import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Utensils,
  QrCode,
  ClipboardList,
  Users,
  Star,
  Plus,
  Trash2,
  RefreshCw,
  Download,
  Lock,
  Edit3,
  Receipt
} from 'lucide-react';
import { apiRequest, formatCurrency } from '../services/api';
import { useApp } from '../context/AppContext';
import ReceiptModal from '../components/ReceiptModal';

export default function AdminDashboard() {
  const { user, notify } = useApp();
  const [tab, setTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [reportPeriod, setReportPeriod] = useState('daily');
  const [reports, setReports] = useState([]);
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [tables, setTables] = useState([]);
  const [orders, setOrders] = useState([]);
  const [staff, setStaff] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [activeReceipt, setActiveReceipt] = useState(null);

  // Forms state
  const [catForm, setCatForm] = useState({ name: '', description: '', display_order: 1 });
  const [itemForm, setItemForm] = useState({
    id: null,
    name: '',
    category_id: '',
    price: '',
    description: '',
    image_url: '/images/dishes/paneer-tikka.svg',
    prep_time_mins: 15,
    is_veg: true,
    is_spicy: false,
    is_featured: false
  });
  const [tableForm, setTableForm] = useState({ table_number: '', capacity: 4, zone: 'Main Dining' });
  const [staffForm, setStaffForm] = useState({ name: '', email: '', password: '', role: 'kitchen', phone: '' });

  const isAuthorized = user && user.role === 'admin';

  const loadAll = useCallback(async () => {
    if (!isAuthorized) return;
    try {
      const [anRes, repRes, catRes, itemRes, tabRes, ordRes, stfRes, revRes] = await Promise.all([
        apiRequest('/admin/analytics'),
        apiRequest(`/admin/reports?period=${reportPeriod}`),
        apiRequest('/menu/categories'),
        apiRequest('/menu/items'),
        apiRequest('/tables'),
        apiRequest('/orders'),
        apiRequest('/admin/staff'),
        apiRequest('/reviews')
      ]);
      setAnalytics(anRes);
      setReports(repRes.rows || []);
      setCategories(catRes.categories || []);
      setItems(itemRes.items || []);
      setTables(tabRes.tables || []);
      setOrders(ordRes.orders || []);
      setStaff(stfRes.staff || []);
      setReviews(revRes.reviews || []);
      if (!itemForm.category_id && catRes.categories?.length) {
        setItemForm((f) => ({ ...f, category_id: catRes.categories[0].id }));
      }
    } catch (err) {
      notify(err.message || 'Failed to load admin data', 'error');
    }
  }, [isAuthorized, reportPeriod]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  if (!isAuthorized) {
    return (
      <div className="container page-section" style={{ maxWidth: 560, textAlign: 'center' }}>
        <div className="glass-panel" style={{ padding: 36 }}>
          <Lock size={44} color="#ffd166" style={{ marginBottom: 12 }} />
          <h1 style={{ fontSize: '1.8rem' }}>Admin Command Center</h1>
          <p style={{ color: 'var(--text-muted)', margin: '10px 0 20px' }}>
            Sign in with an <strong>Admin</strong> account to access revenue analytics, menu CRUD, QR generation, and staff management.
          </p>
          <Link to="/login" className="btn btn-primary">
            Sign In as Admin
          </Link>
        </div>
      </div>
    );
  }

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/menu/categories', { method: 'POST', body: JSON.stringify(catForm) });
      setCatForm({ name: '', description: '', display_order: 1 });
      notify('Category added', 'success');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      await apiRequest(`/menu/categories/${id}`, { method: 'DELETE' });
      notify('Category deleted', 'success');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    try {
      if (itemForm.id) {
        await apiRequest(`/menu/items/${itemForm.id}`, { method: 'PUT', body: JSON.stringify(itemForm) });
        notify('Food item updated', 'success');
      } else {
        await apiRequest('/menu/items', { method: 'POST', body: JSON.stringify(itemForm) });
        notify('Food item added', 'success');
      }
      setItemForm({
        id: null,
        name: '',
        category_id: categories[0]?.id || '',
        price: '',
        description: '',
        image_url: '/images/dishes/paneer-tikka.svg',
        prep_time_mins: 15,
        is_veg: true,
        is_spicy: false,
        is_featured: false
      });
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      const res = await apiRequest(`/menu/items/${id}`, { method: 'DELETE' });
      notify(res.message || 'Item removed', 'success');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleToggleAvailability = async (item) => {
    try {
      await apiRequest(`/menu/items/${item.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_available: !item.is_available })
      });
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleCreateTable = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/tables', { method: 'POST', body: JSON.stringify(tableForm) });
      setTableForm({ table_number: '', capacity: 4, zone: 'Main Dining' });
      notify('Table & unique QR code created!', 'success');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleRegenerateQr = async (tableId) => {
    try {
      await apiRequest(`/tables/${tableId}/qr/regenerate`, { method: 'POST' });
      notify('New QR code generated for table', 'success');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteTable = async (tableId) => {
    try {
      await apiRequest(`/tables/${tableId}`, { method: 'DELETE' });
      notify('Table deleted', 'success');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleCreateStaff = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/staff', { method: 'POST', body: JSON.stringify(staffForm) });
      setStaffForm({ name: '', email: '', password: '', role: 'kitchen', phone: '' });
      notify('Staff account created', 'success');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleToggleStaff = async (member) => {
    try {
      await apiRequest(`/admin/staff/${member.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ is_active: !member.is_active })
      });
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteStaff = async (id) => {
    try {
      await apiRequest(`/admin/staff/${id}`, { method: 'DELETE' });
      notify('Staff account deleted', 'success');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const exportCsvReport = () => {
    const headers = ['Period', 'Orders', 'Subtotal', 'Tax', 'Revenue', 'Paid Orders'];
    const lines = [
      headers.join(','),
      ...reports.map((r) => [r.period_label, r.total_orders, r.subtotal_sum, r.tax_sum, r.revenue_sum, r.paid_orders].join(','))
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ember-gold-${reportPeriod}-sales-report.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const maxRev = Math.max(...(analytics?.dailySales || []).map((d) => Number(d.revenue || 0)), 1);

  return (
    <div className="container page-section">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
          marginBottom: 22
        }}
      >
        <div>
          <span className="badge badge-gold">Enterprise Restaurant Control</span>
          <h1 style={{ fontSize: '2.1rem', marginTop: 6 }}>
            Admin <span className="text-gradient">Analytics &amp; Management</span>
          </h1>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={loadAll}>
          <RefreshCw size={15} /> Refresh Metrics
        </button>
      </div>

      {/* Admin Tab Switcher */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
        {[
          ['analytics', 'Analytics & Reports', BarChart3],
          ['menu', 'Menu & Categories', Utensils],
          ['tables', 'Tables & QR Codes', QrCode],
          ['orders', 'Orders & Billing', ClipboardList],
          ['staff', 'Staff & Reviews', Users]
        ].map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            className={`btn btn-sm ${tab === key ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setTab(key)}
          >
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      {/* TAB 1: ANALYTICS & REPORTS */}
      {tab === 'analytics' && analytics && (
        <div style={{ display: 'grid', gap: 22 }}>
          <div className="grid-stats">
            {[
              { label: 'Total Revenue', val: formatCurrency(analytics.summary.total_revenue) },
              { label: 'Collected Payments', val: formatCurrency(analytics.summary.collected_revenue) },
              { label: 'Total Orders', val: analytics.summary.total_orders },
              { label: 'Total Customers', val: analytics.summary.total_customers },
              { label: 'Occupied Tables', val: `${analytics.summary.occupied_tables} / ${analytics.summary.total_tables}` },
              { label: 'Average Rating', val: `${analytics.summary.avg_rating} ★` }
            ].map((kpi) => (
              <div key={kpi.label} className="card-3d" style={{ padding: 18 }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{kpi.label}</div>
                <div style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--accent-amber)', marginTop: 4 }}>
                  {kpi.val}
                </div>
              </div>
            ))}
          </div>

          <div className="grid-2">
            {/* Revenue Bar Chart */}
            <div className="glass-panel" style={{ padding: 22 }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: 16 }}>Daily Revenue Trend</h2>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 210, paddingTop: 18 }}>
                {(analytics.dailySales || []).map((d) => {
                  const pct = Math.max(12, Math.round((Number(d.revenue) / maxRev) * 100));
                  return (
                    <div
                      key={d.sale_date}
                      style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}
                    >
                      <div style={{ fontSize: '0.72rem', color: 'var(--accent-amber)', marginBottom: 6 }}>
                        ₹{Math.round(d.revenue)}
                      </div>
                      <div style={{ flex: 1, width: '100%', display: 'flex', alignItems: 'flex-end' }}>
                        <div
                          style={{
                            width: '100%',
                            height: `${pct}%`,
                            borderRadius: '8px 8px 4px 4px',
                            background: 'linear-gradient(180deg, #ffd166 0%, #ff6b1a 100%)',
                            boxShadow: '0 6px 16px rgba(255,107,26,0.28)'
                          }}
                        />
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 8 }}>
                        {String(d.sale_date).slice(5)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top Dishes */}
            <div className="glass-panel" style={{ padding: 22 }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: 14 }}>Top Performing Dishes</h2>
              <div style={{ display: 'grid', gap: 10 }}>
                {(analytics.topDishes || []).map((dish) => (
                  <div
                    key={dish.item_name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'rgba(255,255,255,0.03)'
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600 }}>{dish.item_name}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{dish.total_qty} orders sold</div>
                    </div>
                    <strong style={{ color: 'var(--accent-amber)' }}>{formatCurrency(dish.total_sales)}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Daily & Monthly Sales Report Table */}
          <div className="glass-panel table-wrap" style={{ padding: 22 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                marginBottom: 14
              }}
            >
              <h2 style={{ fontSize: '1.35rem' }}>Sales Report ({reportPeriod.toUpperCase()})</h2>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className={`btn btn-sm ${reportPeriod === 'daily' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setReportPeriod('daily')}
                >
                  Daily
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${reportPeriod === 'monthly' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setReportPeriod('monthly')}
                >
                  Monthly
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={exportCsvReport}>
                  <Download size={14} /> Export CSV
                </button>
              </div>
            </div>

            <table className="data-table">
              <thead>
                <tr>
                  <th>Period</th>
                  <th>Total Orders</th>
                  <th>Paid Orders</th>
                  <th>Subtotal</th>
                  <th>GST (5%)</th>
                  <th>Total Revenue</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r.period_label}>
                    <td><strong>{r.period_label}</strong></td>
                    <td>{r.total_orders}</td>
                    <td>{r.paid_orders}</td>
                    <td>{formatCurrency(r.subtotal_sum)}</td>
                    <td>{formatCurrency(r.tax_sum)}</td>
                    <td style={{ color: 'var(--accent-amber)', fontWeight: 700 }}>{formatCurrency(r.revenue_sum)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: MENU & CATEGORIES */}
      {tab === 'menu' && (
        <div style={{ display: 'grid', gap: 24 }}>
          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Category Manager */}
            <div className="glass-panel" style={{ padding: 22 }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Food Categories</h2>
              <form onSubmit={handleCreateCategory} style={{ display: 'grid', gap: 10, marginBottom: 18 }}>
                <input
                  className="input"
                  placeholder="New category name"
                  required
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Description"
                  value={catForm.description}
                  onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  <Plus size={15} /> Add Category
                </button>
              </form>

              <div style={{ display: 'grid', gap: 8 }}>
                {categories.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'rgba(255,255,255,0.03)'
                    }}
                  >
                    <div>
                      <strong>{c.name}</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {c.item_count || 0} dishes
                      </div>
                    </div>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteCategory(c.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Food Item Form */}
            <div className="glass-panel" style={{ padding: 22 }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>
                {itemForm.id ? 'Edit Food Item' : 'Add New Food Item'}
              </h2>
              <form onSubmit={handleSaveItem} style={{ display: 'grid', gap: 10 }}>
                <input
                  className="input"
                  placeholder="Dish name"
                  required
                  value={itemForm.name}
                  onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
                />
                <div className="grid-2" style={{ gap: 10 }}>
                  <select
                    className="select"
                    value={itemForm.category_id}
                    onChange={(e) => setItemForm({ ...itemForm, category_id: e.target.value })}
                    required
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    className="input"
                    placeholder="Price (INR)"
                    required
                    min="1"
                    value={itemForm.price}
                    onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })}
                  />
                </div>
                <textarea
                  className="textarea"
                  rows={2}
                  placeholder="Dish description"
                  value={itemForm.description}
                  onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Image URL e.g. /images/dishes/paneer-tikka.svg"
                  value={itemForm.image_url}
                  onChange={(e) => setItemForm({ ...itemForm, image_url: e.target.value })}
                />
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.88rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <input
                      type="checkbox"
                      checked={Boolean(itemForm.is_veg)}
                      onChange={(e) => setItemForm({ ...itemForm, is_veg: e.target.checked })}
                    />
                    Vegetarian
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <input
                      type="checkbox"
                      checked={Boolean(itemForm.is_spicy)}
                      onChange={(e) => setItemForm({ ...itemForm, is_spicy: e.target.checked })}
                    />
                    Spicy
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <input
                      type="checkbox"
                      checked={Boolean(itemForm.is_featured)}
                      onChange={(e) => setItemForm({ ...itemForm, is_featured: e.target.checked })}
                    />
                    Featured
                  </label>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                    <Plus size={15} /> {itemForm.id ? 'Update Dish' : 'Create Dish'}
                  </button>
                  {itemForm.id && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() =>
                        setItemForm({
                          id: null,
                          name: '',
                          category_id: categories[0]?.id || '',
                          price: '',
                          description: '',
                          image_url: '/images/dishes/paneer-tikka.svg',
                          prep_time_mins: 15,
                          is_veg: true,
                          is_spicy: false,
                          is_featured: false
                        })
                      }
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Menu Items Table */}
          <div className="glass-panel table-wrap" style={{ padding: 20 }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>All Menu Dishes ({items.length})</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Dish</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.name}</strong>
                    </td>
                    <td>{item.category_name}</td>
                    <td>{formatCurrency(item.price)}</td>
                    <td>
                      <button
                        type="button"
                        className={`badge ${item.is_available ? 'badge-green' : 'badge-red'}`}
                        style={{ cursor: 'pointer', border: 'none' }}
                        onClick={() => handleToggleAvailability(item)}
                      >
                        {item.is_available ? 'Available' : 'Unavailable'}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() =>
                            setItemForm({
                              id: item.id,
                              name: item.name,
                              category_id: item.category_id,
                              price: item.price,
                              description: item.description || '',
                              image_url: item.image_url || '',
                              prep_time_mins: item.prep_time_mins,
                              is_veg: Boolean(item.is_veg),
                              is_spicy: Boolean(item.is_spicy),
                              is_featured: Boolean(item.is_featured)
                            })
                          }
                        >
                          <Edit3 size={14} />
                        </button>
                        <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteItem(item.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: TABLES & QR CODES */}
      {tab === 'tables' && (
        <div style={{ display: 'grid', gap: 22 }}>
          <form
            onSubmit={handleCreateTable}
            className="glass-panel"
            style={{ padding: 20, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end' }}
          >
            <div style={{ flex: '1 1 150px' }}>
              <label className="input-label">Table Number</label>
              <input
                className="input"
                placeholder="e.g. T09"
                required
                value={tableForm.table_number}
                onChange={(e) => setTableForm({ ...tableForm, table_number: e.target.value })}
              />
            </div>
            <div style={{ flex: '1 1 140px' }}>
              <label className="input-label">Capacity</label>
              <input
                type="number"
                className="input"
                min="1"
                max="20"
                value={tableForm.capacity}
                onChange={(e) => setTableForm({ ...tableForm, capacity: Number(e.target.value) })}
              />
            </div>
            <div style={{ flex: '1 1 180px' }}>
              <label className="input-label">Dining Zone</label>
              <input
                className="input"
                value={tableForm.zone}
                onChange={(e) => setTableForm({ ...tableForm, zone: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Add Table &amp; Generate QR
            </button>
          </form>

          <div className="grid-menu">
            {tables.map((t) => (
              <div key={t.id} className="card-3d" style={{ padding: 18, textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <strong style={{ fontSize: '1.15rem', color: 'var(--accent-amber)' }}>Table {t.table_number}</strong>
                  <span className="badge badge-gold">{t.zone}</span>
                </div>
                {t.qr_image_data && (
                  <img
                    src={t.qr_image_data}
                    alt={`QR ${t.table_number}`}
                    style={{ width: 165, borderRadius: 12, margin: '8px auto', display: 'block' }}
                  />
                )}
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', wordBreak: 'break-all' }}>
                  Token: <strong>{t.qr_token}</strong> • Scans: {t.scans_count || 0}
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  {t.qr_image_data && (
                    <a
                      href={t.qr_image_data}
                      download={`table-${t.table_number}-qr.png`}
                      className="btn btn-outline btn-sm"
                    >
                      <Download size={14} /> PNG
                    </a>
                  )}
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleRegenerateQr(t.id)}>
                    <RefreshCw size={14} /> New QR
                  </button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteTable(t.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ORDERS & BILLING */}
      {tab === 'orders' && (
        <div className="glass-panel table-wrap" style={{ padding: 20 }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>All Customer Orders ({orders.length})</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Table</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Order Status</th>
                <th>Payment</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td><strong>{o.order_number}</strong></td>
                  <td>Table {o.table_number}</td>
                  <td>{o.customer_name}</td>
                  <td style={{ color: 'var(--accent-amber)', fontWeight: 700 }}>{formatCurrency(o.total_amount)}</td>
                  <td>
                    <select
                      className="select"
                      style={{ padding: '6px 10px', minWidth: 130 }}
                      value={o.status}
                      onChange={async (e) => {
                        await apiRequest(`/orders/${o.id}/status`, {
                          method: 'PATCH',
                          body: JSON.stringify({ status: e.target.value })
                        });
                        notify(`Order #${o.order_number} updated`, 'success');
                        loadAll();
                      }}
                    >
                      {['pending', 'received', 'preparing', 'ready', 'completed', 'rejected'].map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <select
                      className="select"
                      style={{ padding: '6px 10px', minWidth: 110 }}
                      value={o.payment_status}
                      onChange={async (e) => {
                        await apiRequest(`/payments/${o.id}/status`, {
                          method: 'PATCH',
                          body: JSON.stringify({ status: e.target.value })
                        });
                        notify('Payment status updated', 'success');
                        loadAll();
                      }}
                    >
                      {['pending', 'paid', 'failed', 'refunded'].map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={async () => {
                        const res = await apiRequest(`/payments/receipt/${o.id}`);
                        setActiveReceipt(res.receipt);
                      }}
                    >
                      <Receipt size={14} /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 5: STAFF & REVIEWS */}
      {tab === 'staff' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="glass-panel" style={{ padding: 22 }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Manage Kitchen &amp; Waiter Staff</h2>
            <form onSubmit={handleCreateStaff} style={{ display: 'grid', gap: 10, marginBottom: 18 }}>
              <input
                className="input"
                placeholder="Full Name"
                required
                value={staffForm.name}
                onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
              />
              <div className="grid-2" style={{ gap: 10 }}>
                <input
                  type="email"
                  className="input"
                  placeholder="Email"
                  required
                  value={staffForm.email}
                  onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
                />
                <input
                  type="password"
                  className="input"
                  placeholder="Password (min 6)"
                  required
                  minLength={6}
                  value={staffForm.password}
                  onChange={(e) => setStaffForm({ ...staffForm, password: e.target.value })}
                />
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <select
                  className="select"
                  value={staffForm.role}
                  onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })}
                >
                  <option value="kitchen">Kitchen Staff</option>
                  <option value="waiter">Waiter Staff</option>
                  <option value="admin">Admin Manager</option>
                </select>
                <input
                  className="input"
                  placeholder="Phone"
                  value={staffForm.phone}
                  onChange={(e) => setStaffForm({ ...staffForm, phone: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={15} /> Add Staff Member
              </button>
            </form>

            <div style={{ display: 'grid', gap: 10 }}>
              {staff.map((m) => (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.03)'
                  }}
                >
                  <div>
                    <strong>{m.name}</strong>{' '}
                    <span className="badge badge-gold" style={{ marginLeft: 6 }}>
                      {m.role}
                    </span>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{m.email}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${m.is_active ? 'btn-success' : 'btn-danger'}`}
                      onClick={() => handleToggleStaff(m)}
                    >
                      {m.is_active ? 'Active' : 'Disabled'}
                    </button>
                    {m.id !== user.id && (
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteStaff(m.id)}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Reviews */}
          <div className="glass-panel" style={{ padding: 22 }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Customer Reviews ({reviews.length})</h2>
            <div style={{ display: 'grid', gap: 12 }}>
              {reviews.map((r) => (
                <div
                  key={r.id}
                  style={{ padding: 14, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-soft)' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <strong>{r.customer_name}</strong>
                    <span className="badge badge-gold">
                      <Star size={12} fill="#ffd166" /> {r.rating}/5
                    </span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <ReceiptModal receipt={activeReceipt} onClose={() => setActiveReceipt(null)} />
    </div>
  );
}
