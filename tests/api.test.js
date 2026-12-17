const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

process.env.NODE_ENV = 'test';
process.env.DB_CLIENT = 'sqlite';
process.env.SQLITE_PATH = './database/test_restaurant.sqlite';

const app = require('../src/app');
const { seedDatabase } = require('../database/setup');
const db = require('../src/config/db');

let server;
let baseUrl;
let adminToken;
let kitchenToken;
let waiterToken;
let customerToken;
let createdOrderId;
let createdTableId;

async function api(path, options = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  const data = await res.json();
  return { status: res.status, data };
}

test.before(async () => {
  await seedDatabase({ reset: true });
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${addr.port}/api`;
});

test.after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await db.closeDb();
});

test('1. Health check and seeded menu loading', async () => {
  const health = await api('/health');
  assert.equal(health.status, 200);
  assert.equal(health.data.success, true);

  const menu = await api('/menu?veg=true&search=paneer');
  assert.equal(menu.status, 200);
  assert.ok(menu.data.items.length >= 1);
  assert.ok(menu.data.categories.length >= 6);
});

test('2. JWT Authentication & RBAC enforcement', async () => {
  const unauth = await api('/admin/analytics');
  assert.equal(unauth.status, 401);

  const loginAdmin = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'admin@embergold.com', password: 'Admin@123' })
  });
  assert.equal(loginAdmin.status, 200);
  adminToken = loginAdmin.data.token;

  const loginKitchen = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'kitchen@embergold.com', password: 'Kitchen@123' })
  });
  kitchenToken = loginKitchen.data.token;

  const loginWaiter = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'waiter@embergold.com', password: 'Waiter@123' })
  });
  waiterToken = loginWaiter.data.token;

  const loginCustomer = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'customer@embergold.com', password: 'Customer@123' })
  });
  customerToken = loginCustomer.data.token;

  // Customer cannot access admin analytics
  const forbidden = await api('/admin/analytics', {
    headers: { Authorization: `Bearer ${customerToken}` }
  });
  assert.equal(forbidden.status, 403);
});

test('3. QR Code Table Identification', async () => {
  const qrRes = await api('/tables/qr/QR-T01-EMBER');
  assert.equal(qrRes.status, 200);
  assert.equal(qrRes.data.table.table_number, 'T01');
  assert.ok(qrRes.data.table.scans_count >= 1);
});

test('4. Customer Order Placement, Kitchen Progression & Digital Payment Receipt', async () => {
  const place = await api('/orders', {
    method: 'POST',
    headers: { Authorization: `Bearer ${customerToken}` },
    body: JSON.stringify({
      table_id: 2,
      customer_name: 'Integration Tester',
      special_notes: 'Extra crispy',
      payment_method: 'cash',
      pay_now: false,
      items: [
        { food_item_id: 1, quantity: 2 },
        { food_item_id: 15, quantity: 1 }
      ]
    })
  });
  assert.equal(place.status, 201);
  createdOrderId = place.data.order.id;
  assert.equal(place.data.order.status, 'pending');
  assert.equal(Number(place.data.order.subtotal), 970); // 380*2 + 210
  assert.equal(Number(place.data.order.tax_amount), 48.5);
  assert.equal(Number(place.data.order.total_amount), 1018.5);

  // Kitchen progresses status: received -> preparing -> ready -> completed
  for (const nextStatus of ['received', 'preparing', 'ready', 'completed']) {
    const upd = await api(`/orders/${createdOrderId}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${kitchenToken}` },
      body: JSON.stringify({ status: nextStatus })
    });
    assert.equal(upd.status, 200);
    assert.equal(upd.data.order.status, nextStatus);
  }

  // Test mode UPI checkout
  const pay = await api('/payments/checkout', {
    method: 'POST',
    body: JSON.stringify({ order_id: createdOrderId, payment_method: 'upi' })
  });
  assert.equal(pay.status, 200);
  assert.equal(pay.data.receipt.order.payment_status, 'paid');
  assert.ok(pay.data.receipt.payment.transaction_id.startsWith('TXN-'));

  const receipt = await api(`/payments/receipt/${createdOrderId}`);
  assert.equal(receipt.status, 200);
  assert.equal(receipt.data.receipt.items.length, 2);
});

test('5. Waiter table update, Reviews, and Admin CRUD + Analytics', async () => {
  const waiterUpd = await api('/tables/2', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${waiterToken}` },
    body: JSON.stringify({ status: 'cleaning' })
  });
  assert.equal(waiterUpd.status, 200);
  assert.equal(waiterUpd.data.table.status, 'cleaning');

  const reviewPost = await api('/reviews', {
    method: 'POST',
    body: JSON.stringify({
      customer_name: 'Test Diner',
      rating: 5,
      food_rating: 5,
      service_rating: 5,
      comment: 'Seamless QR ordering and great lamb chops!'
    })
  });
  assert.equal(reviewPost.status, 201);

  const newTable = await api('/tables', {
    method: 'POST',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ table_number: 'T99', capacity: 6, zone: 'VIP Terrace' })
  });
  assert.equal(newTable.status, 201);
  createdTableId = newTable.data.table.id;
  assert.ok(newTable.data.table.qr_token.startsWith('QR-T99-'));
  assert.ok(newTable.data.table.qr_image_data.startsWith('data:image/png;base64,'));

  const analytics = await api('/admin/analytics', {
    headers: { Authorization: `Bearer ${adminToken}` }
  });
  assert.equal(analytics.status, 200);
  assert.ok(analytics.data.summary.total_orders >= 7);
  assert.ok(analytics.data.summary.total_revenue > 0);

  const delTable = await api(`/tables/${createdTableId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${adminToken}` }
  });
  assert.equal(delTable.status, 200);
});
