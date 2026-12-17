require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const db = require('../src/config/db');
const { generateTableQrPayload } = require('../src/utils/qrHelper');

async function ensureSchema() {
  const client = db.getClientType();
  const schemaFile = client === 'sqlite' ? 'schema.sqlite.sql' : 'schema.sql';
  const sql = fs.readFileSync(path.join(__dirname, schemaFile), 'utf8');
  await db.execRawScript(sql);
}

async function seedDatabase({ reset = false } = {}) {
  await ensureSchema();

  if (reset) {
    await db.query('DELETE FROM reviews');
    await db.query('DELETE FROM payments');
    await db.query('DELETE FROM order_items');
    await db.query('DELETE FROM orders');
    await db.query('DELETE FROM food_items');
    await db.query('DELETE FROM food_categories');
    await db.query('DELETE FROM qr_codes');
    await db.query('DELETE FROM tables');
    await db.query('DELETE FROM users');
    await db.query('DELETE FROM restaurants');
  }

  const existingRestaurants = await db.query('SELECT id FROM restaurants LIMIT 1');
  if (existingRestaurants.rows.length > 0) {
    console.log('Database already seeded. Skipping seed.');
    return;
  }

  // 1. Restaurant
  const restRes = await db.query(
    `INSERT INTO restaurants (name, slug, tagline, address, phone, email, tax_rate, currency, logo_url)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      'Ember & Gold Kitchen',
      'ember-and-gold',
      'Fire-Crafted Gastronomy • Scan, Order & Savor',
      '42 Saffron Boulevard, Culinary District, Bengaluru',
      '+91 98765 43210',
      'hello@embergold.com',
      0.05,
      'INR',
      '/images/brand-crest.svg'
    ]
  );
  const restaurantId = restRes.insertId;

  // 2. Users (Admin, Kitchen, Waiter, Customer)
  const usersSeed = [
    ['Aarav Mehta', 'admin@embergold.com', 'Admin@123', 'admin', '+91 98100 10001'],
    ['Chef Kabir Rao', 'kitchen@embergold.com', 'Kitchen@123', 'kitchen', '+91 98100 10002'],
    ['Chef Maya Nair', 'chef.maya@embergold.com', 'Kitchen@123', 'kitchen', '+91 98100 10003'],
    ['Rohan Verma', 'waiter@embergold.com', 'Waiter@123', 'waiter', '+91 98100 10004'],
    ['Ananya Iyer', 'waiter.ananya@embergold.com', 'Waiter@123', 'waiter', '+91 98100 10005'],
    ['Vikram Sharma', 'customer@embergold.com', 'Customer@123', 'customer', '+91 98100 10006']
  ];

  const userIds = {};
  for (const [name, email, plainPass, role, phone] of usersSeed) {
    const hash = await bcrypt.hash(plainPass, 10);
    const res = await db.query(
      `INSERT INTO users (restaurant_id, name, email, password_hash, role, phone, is_active)
       VALUES (?, ?, ?, ?, ?, ?, 1)`,
      [restaurantId, name, email, hash, role, phone]
    );
    userIds[email] = res.insertId;
  }

  const waiterId1 = userIds['waiter@embergold.com'];
  const waiterId2 = userIds['waiter.ananya@embergold.com'];
  const customerId = userIds['customer@embergold.com'];

  // 3. Tables & 4. QR Codes
  const tablesSeed = [
    ['T01', 2, 'Main Dining', 'occupied', waiterId1],
    ['T02', 4, 'Main Dining', 'available', waiterId1],
    ['T03', 4, 'Main Dining', 'occupied', waiterId1],
    ['T04', 6, 'Rooftop Lounge', 'available', waiterId2],
    ['T05', 4, 'Rooftop Lounge', 'reserved', waiterId2],
    ['T06', 8, 'VIP Gold Alcove', 'occupied', waiterId2],
    ['T07', 2, 'Garden Patio', 'available', waiterId1],
    ['T08', 4, 'Garden Patio', 'cleaning', waiterId2]
  ];

  const tableIds = {};
  for (const [tableNumber, capacity, zone, status, assignedWaiter] of tablesSeed) {
    const tRes = await db.query(
      `INSERT INTO tables (restaurant_id, table_number, capacity, zone, status, assigned_waiter_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [restaurantId, tableNumber, capacity, zone, status, assignedWaiter]
    );
    const tableId = tRes.insertId;
    tableIds[tableNumber] = tableId;

    const deterministicToken = `QR-${tableNumber}-EMBER`;
    const { token, qrUrl, qrImageData } = await generateTableQrPayload(tableNumber, deterministicToken);
    await db.query(
      `INSERT INTO qr_codes (restaurant_id, table_id, token, qr_url, qr_image_data, scans_count, is_active)
       VALUES (?, ?, ?, ?, ?, ?, 1)`,
      [restaurantId, tableId, token, qrUrl, qrImageData, Math.floor(Math.random() * 40) + 12]
    );
  }

  // 5. Food Categories
  const categoriesSeed = [
    ['Signature Starters', 'Charcoal-kissed small plates & gourmet tapas', 'Flame', 1],
    ['Wood-Fired Grills', 'Sizzling platters straight from our oak-ember grill', 'UtensilsCrossed', 2],
    ['Royal Mains', 'Slow-simmered curries, risottos & aromatic biryanis', 'ChefHat', 3],
    ['Artisan Burgers & Pizzas', 'Hand-tossed sourdough & brioche gourmet classics', 'Pizza', 4],
    ['Gold Leaf Desserts', 'Warm molten patisserie & decadent sweet finales', 'CakeSlice', 5],
    ['Craft Beverages', 'Smoked mocktails, cold brews & citrus coolers', 'Wine', 6]
  ];

  const catIds = {};
  for (const [name, description, icon, displayOrder] of categoriesSeed) {
    const cRes = await db.query(
      `INSERT INTO food_categories (restaurant_id, name, description, icon, display_order, is_active)
       VALUES (?, ?, ?, ?, ?, 1)`,
      [restaurantId, name, description, icon, displayOrder]
    );
    catIds[name] = cRes.insertId;
  }

  // 6. Food Items
  const itemsSeed = [
    [
      'Signature Starters',
      'Truffle Charcoal Paneer Tikka',
      'Smoked cottage cheese marinated in black truffle oil, saffron yogurt & charred bell peppers.',
      380,
      '/images/dishes/paneer-tikka.svg',
      14, 1, 1, 1, 4.9
    ],
    [
      'Signature Starters',
      'Ember Garlic Butter Prawns',
      'Jumbo tiger prawns seared in roasted garlic herb butter, chili flakes & charred lemon.',
      540,
      '/images/dishes/garlic-prawns.svg',
      16, 0, 1, 1, 4.9
    ],
    [
      'Signature Starters',
      'Crispy Lotus Stem Honey Chili',
      'Golden wok-tossed lotus root glazed with wildflower honey, toasted sesame & scallions.',
      320,
      '/images/dishes/lotus-stem.svg',
      12, 1, 1, 0, 4.7
    ],
    [
      'Wood-Fired Grills',
      'Saffron Herb Chicken Skewers',
      'Flame-grilled free-range chicken skewers basted with saffron-sumac glaze & toum.',
      460,
      '/images/dishes/chicken-skewers.svg',
      18, 0, 1, 1, 4.8
    ],
    [
      'Wood-Fired Grills',
      'Charred Portobello Chimichurri',
      'Wood-fired stuffed portobello caps with aged cheddar, roasted garlic & herb chimichurri.',
      410,
      '/images/dishes/portobello-grill.svg',
      15, 1, 0, 0, 4.6
    ],
    [
      'Wood-Fired Grills',
      'Ember-Roasted Lamb Chops',
      '24-hour rosemary & peppercorn marinated lamb cutlets finished over glowing oak charcoal.',
      760,
      '/images/dishes/lamb-chops.svg',
      22, 0, 1, 1, 5.0
    ],
    [
      'Royal Mains',
      '24-Hour Dal Makhani & Gold Naan',
      'Velvety black lentils simmered overnight with smoked butter, served with garlic butter naan.',
      440,
      '/images/dishes/dal-makhani.svg',
      16, 1, 0, 1, 4.9
    ],
    [
      'Royal Mains',
      'Wild Mushroom Truffle Risotto',
      'Creamy Arborio rice slow-cooked with porcini broth, parmesan crisp & truffle essence.',
      520,
      '/images/dishes/truffle-risotto.svg',
      20, 1, 0, 1, 4.8
    ],
    [
      'Royal Mains',
      'Hyderabadi Zafrani Dum Biryani',
      'Aged basmati layered with caramelized onions, saffron milk, mint & burani raita.',
      560,
      '/images/dishes/zafrani-biryani.svg',
      22, 0, 1, 1, 4.9
    ],
    [
      'Artisan Burgers & Pizzas',
      'Smoked Ember Brioche Burger',
      'Double seared patty, aged cheddar, caramelized bourbon-free onion jam & truffle fries.',
      450,
      '/images/dishes/ember-burger.svg',
      16, 0, 0, 1, 4.8
    ],
    [
      'Artisan Burgers & Pizzas',
      'Burrata & Roasted Tomato Fire Pizza',
      '48-hour fermented sourdough crust topped with San Marzano sauce, fresh burrata & basil oil.',
      590,
      '/images/dishes/burrata-pizza.svg',
      15, 1, 0, 1, 4.9
    ],
    [
      'Artisan Burgers & Pizzas',
      'Peri-Peri Crispy Chicken Sliders',
      'Three toasted brioche sliders with smoked chili aioli & pickled jalapeño slaw.',
      390,
      '/images/dishes/chicken-sliders.svg',
      14, 0, 1, 0, 4.7
    ],
    [
      'Gold Leaf Desserts',
      'Molten Dark Chocolate Lava Cake',
      '70% Belgian dark chocolate fondant with warm salted caramel core & vanilla bean gelato.',
      340,
      '/images/dishes/lava-cake.svg',
      14, 1, 0, 1, 5.0
    ],
    [
      'Gold Leaf Desserts',
      'Saffron Pistachio Tiramisu',
      'Espresso-soaked savoiardi layered with saffron mascarpone cream & roasted pistachios.',
      360,
      '/images/dishes/saffron-tiramisu.svg',
      10, 1, 0, 0, 4.8
    ],
    [
      'Craft Beverages',
      'Golden Mango Passion Cooler',
      'Alphonso mango puree shaken with passionfruit, sparkling ginger & mint mist.',
      210,
      '/images/dishes/mango-cooler.svg',
      6, 1, 0, 1, 4.8
    ],
    [
      'Craft Beverages',
      'Smoked Espresso Caramel Tonic',
      'Double-shot dark roast espresso poured over chilled botanical tonic & burnt orange peel.',
      230,
      '/images/dishes/espresso-tonic.svg',
      5, 1, 0, 0, 4.7
    ]
  ];

  const foodIds = {};
  for (const [catName, name, description, price, imageUrl, prep, isVeg, isSpicy, isFeatured, rating] of itemsSeed) {
    const fRes = await db.query(
      `INSERT INTO food_items
       (restaurant_id, category_id, name, description, price, image_url, prep_time_mins, is_veg, is_spicy, is_featured, is_available, rating)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`,
      [restaurantId, catIds[catName], name, description, price, imageUrl, prep, isVeg, isSpicy, isFeatured, rating]
    );
    foodIds[name] = { id: fRes.insertId, price, name };
  }

  // 7. Sample Historical & Live Orders + 8. Order Items + 9. Payments
  const sampleOrders = [
    {
      orderNumber: 'ORD-1001',
      table: 'T02',
      customerName: 'Vikram Sharma',
      customerId,
      waiterId: waiterId1,
      status: 'completed',
      paymentStatus: 'paid',
      method: 'upi',
      daysAgo: 3,
      items: [
        ['Truffle Charcoal Paneer Tikka', 2],
        ['24-Hour Dal Makhani & Gold Naan', 1],
        ['Golden Mango Passion Cooler', 2]
      ]
    },
    {
      orderNumber: 'ORD-1002',
      table: 'T04',
      customerName: 'Priya Menon',
      customerId: null,
      waiterId: waiterId2,
      status: 'completed',
      paymentStatus: 'paid',
      method: 'online',
      daysAgo: 2,
      items: [
        ['Ember-Roasted Lamb Chops', 1],
        ['Burrata & Roasted Tomato Fire Pizza', 1],
        ['Molten Dark Chocolate Lava Cake', 2]
      ]
    },
    {
      orderNumber: 'ORD-1003',
      table: 'T05',
      customerName: 'Siddharth Kulkarni',
      customerId: null,
      waiterId: waiterId2,
      status: 'completed',
      paymentStatus: 'paid',
      method: 'card',
      daysAgo: 1,
      items: [
        ['Hyderabadi Zafrani Dum Biryani', 2],
        ['Saffron Herb Chicken Skewers', 1],
        ['Smoked Espresso Caramel Tonic', 2]
      ]
    },
    {
      orderNumber: 'ORD-1004',
      table: 'T01',
      customerName: 'Vikram Sharma',
      customerId,
      waiterId: waiterId1,
      status: 'preparing',
      paymentStatus: 'paid',
      method: 'upi',
      daysAgo: 0,
      items: [
        ['Ember Garlic Butter Prawns', 1],
        ['Wild Mushroom Truffle Risotto', 1],
        ['Golden Mango Passion Cooler', 1]
      ]
    },
    {
      orderNumber: 'ORD-1005',
      table: 'T03',
      customerName: 'Neha Kapoor',
      customerId: null,
      waiterId: waiterId1,
      status: 'pending',
      paymentStatus: 'pending',
      method: 'cash',
      daysAgo: 0,
      items: [
        ['Smoked Ember Brioche Burger', 2],
        ['Crispy Lotus Stem Honey Chili', 1]
      ]
    },
    {
      orderNumber: 'ORD-1006',
      table: 'T06',
      customerName: 'Arjun Malhotra',
      customerId: null,
      waiterId: waiterId2,
      status: 'ready',
      paymentStatus: 'paid',
      method: 'online',
      daysAgo: 0,
      items: [
        ['Ember-Roasted Lamb Chops', 2],
        ['Saffron Pistachio Tiramisu', 2]
      ]
    }
  ];

  const createdOrderIds = [];
  for (const ord of sampleOrders) {
    let subtotal = 0;
    const resolvedItems = ord.items.map(([itemName, qty]) => {
      const f = foodIds[itemName];
      const lineTotal = Number((f.price * qty).toFixed(2));
      subtotal += lineTotal;
      return { ...f, qty, lineTotal };
    });

    const tax = Number((subtotal * 0.05).toFixed(2));
    const total = Number((subtotal + tax).toFixed(2));
    const createdAt = new Date(Date.now() - ord.daysAgo * 86400000)
      .toISOString()
      .slice(0, 19)
      .replace('T', ' ');

    const oRes = await db.query(
      `INSERT INTO orders
       (restaurant_id, table_id, customer_id, waiter_id, customer_name, order_number, status, subtotal, tax_amount, total_amount, special_notes, payment_status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        restaurantId,
        tableIds[ord.table],
        ord.customerId,
        ord.waiterId,
        ord.customerName,
        ord.orderNumber,
        ord.status,
        subtotal,
        tax,
        total,
        'Medium spice, serve hot',
        ord.paymentStatus,
        createdAt,
        createdAt
      ]
    );
    const orderId = oRes.insertId;
    createdOrderIds.push(orderId);

    for (const item of resolvedItems) {
      await db.query(
        `INSERT INTO order_items (order_id, food_item_id, item_name, quantity, unit_price, total_price)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, item.id, item.name, item.qty, item.price, item.lineTotal]
      );
    }

    await db.query(
      `INSERT INTO payments (order_id, restaurant_id, payment_method, payment_gateway, transaction_id, receipt_number, amount, status, paid_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderId,
        restaurantId,
        ord.method,
        ord.method === 'cash' ? 'Table Cash Register' : 'SmartPay Test Gateway',
        `TXN-${ord.orderNumber}-${Date.now().toString().slice(-4)}`,
        `RCP-${ord.orderNumber}`,
        total,
        ord.paymentStatus,
        ord.paymentStatus === 'paid' ? createdAt : null,
        createdAt
      ]
    );
  }

  // 10. Reviews
  const reviewsSeed = [
    [
      createdOrderIds[0],
      customerId,
      'Vikram Sharma',
      5,
      5,
      5,
      'Scanned the table QR and ordered in 30 seconds! The Truffle Paneer Tikka and live kitchen tracker felt super futuristic.'
    ],
    [
      createdOrderIds[1],
      null,
      'Priya Menon',
      5,
      5,
      4,
      'Ember-Roasted Lamb Chops were phenomenal and paying via UPI right from our table saved us waiting for the bill.'
    ],
    [
      createdOrderIds[2],
      null,
      'Siddharth Kulkarni',
      4,
      5,
      4,
      'Loved the dark golden ambience and the Hyderabadi Zafrani Biryani. Smooth QR ordering experience!'
    ]
  ];

  for (const [orderId, custId, custName, rating, foodRating, serviceRating, comment] of reviewsSeed) {
    await db.query(
      `INSERT INTO reviews (restaurant_id, order_id, customer_id, customer_name, rating, food_rating, service_rating, comment)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [restaurantId, orderId, custId, custName, rating, foodRating, serviceRating, comment]
    );
  }

  console.log(`Database seeded successfully using ${db.getClientType().toUpperCase()} client.`);
}

if (require.main === module) {
  const reset = process.argv.includes('--reset');
  seedDatabase({ reset })
    .then(async () => {
      await db.closeDb();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error('Database setup failed:', err);
      await db.closeDb();
      process.exit(1);
    });
}

module.exports = { ensureSchema, seedDatabase };
