import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ConciergeBell,
  Users,
  Plus,
  CheckCircle2,
  Banknote,
  RefreshCw,
  Lock,
  X
} from 'lucide-react';
import { apiRequest, formatCurrency, subscribeOrderStream } from '../services/api';
import { useApp } from '../context/AppContext';

export default function WaiterDashboard() {
  const { user, notify } = useApp();
  const [tables, setTables] = useState([]);
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [assistTable, setAssistTable] = useState(null);
  const [assistItems, setAssistItems] = useState([]);
  const [assistNotes, setAssistNotes] = useState('');
  const [loading, setLoading] = useState(true);

  const isAuthorized = user && ['waiter', 'admin'].includes(user.role);

  const loadData = useCallback(async () => {
    if (!isAuthorized) return;
    setLoading(true);
    try {
      const [tRes, oRes, mRes] = await Promise.all([
        apiRequest('/tables'),
        apiRequest('/orders?status=pending,received,preparing,ready'),
        apiRequest('/menu')
      ]);
      setTables(tRes.tables || []);
      setOrders(oRes.orders || []);
      setMenuItems(mRes.items || []);
    } catch (err) {
      notify(err.message || 'Failed to load waiter floor data', 'error');
    } finally {
      setLoading(false);
    }
  }, [isAuthorized]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (!isAuthorized) return;
    const unsub = subscribeOrderStream(() => {
      loadData();
    });
    return unsub;
  }, [isAuthorized, loadData]);

  const updateTableStatus = async (tableId, status) => {
    try {
      await apiRequest(`/tables/${tableId}`, {
        method: 'PUT',
        body: JSON.stringify({ status })
      });
      notify(`Table status set to ${status}`, 'success');
      loadData();
    } catch (err) {
      notify(err.message || 'Failed to update table status', 'error');
    }
  };

  const markOrderServed = async (orderId) => {
    try {
      await apiRequest(`/orders/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'completed' })
      });
      notify('Order marked served & completed', 'success');
      loadData();
    } catch (err) {
      notify(err.message || 'Failed to complete order', 'error');
    }
  };

  const markOrderCashPaid = async (orderId) => {
    try {
      await apiRequest(`/payments/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'paid' })
      });
      notify('Payment confirmed as PAID', 'success');
      loadData();
    } catch (err) {
      notify(err.message || 'Failed to update payment', 'error');
    }
  };

  const addAssistItem = (food) => {
    setAssistItems((prev) => {
      const idx = prev.findIndex((i) => i.id === food.id);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { ...food, quantity: 1 }];
    });
  };

  const submitAssistOrder = async (e) => {
    e.preventDefault();
    if (!assistTable || assistItems.length === 0) return;
    try {
      await apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify({
          table_id: assistTable.id,
          customer_name: `Table ${assistTable.table_number} (Waiter Assisted)`,
          special_notes: assistNotes,
          payment_method: 'cash',
          items: assistItems.map((i) => ({ food_item_id: i.id, quantity: i.quantity }))
        })
      });
      notify(`Assisted order placed for Table ${assistTable.table_number}`, 'success');
      setAssistTable(null);
      setAssistItems([]);
      setAssistNotes('');
      loadData();
    } catch (err) {
      notify(err.message || 'Could not place assisted order', 'error');
    }
  };

  if (!isAuthorized) {
    return (
      <div className="container page-section" style={{ maxWidth: 560, textAlign: 'center' }}>
        <div className="glass-panel" style={{ padding: 36 }}>
          <Lock size={44} color="#ffd166" style={{ marginBottom: 12 }} />
          <h1 style={{ fontSize: '1.8rem' }}>Waiter Floor Portal</h1>
          <p style={{ color: 'var(--text-muted)', margin: '10px 0 20px' }}>
            Sign in with a <strong>Waiter</strong> or <strong>Admin</strong> account to manage floor tables and assist guests.
          </p>
          <Link to="/login" className="btn btn-primary">
            Sign In to Waiter Portal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page-section">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
          marginBottom: 24
        }}
      >
        <div>
          <span className="badge badge-gold">
            <ConciergeBell size={13} /> Floor &amp; Table Management
          </span>
          <h1 style={{ fontSize: '2.1rem', marginTop: 6 }}>
            Waiter <span className="text-gradient">Service Dashboard</span>
          </h1>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={loadData}>
          <RefreshCw size={15} /> Refresh Floor
        </button>
      </div>

      {/* Tables Floor Grid */}
      <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Restaurant Tables &amp; Availability</h2>
      {loading ? (
        <div className="glass-panel" style={{ padding: 32, textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading floor map...
        </div>
      ) : (
        <div className="grid-stats" style={{ marginBottom: 32 }}>
          {tables.map((t) => (
            <div key={t.id} className="card-3d" style={{ padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <strong style={{ fontSize: '1.25rem', color: 'var(--accent-amber)' }}>Table {t.table_number}</strong>
                <span
                  className={`badge ${
                    t.status === 'available'
                      ? 'badge-green'
                      : t.status === 'occupied'
                      ? 'badge-orange'
                      : t.status === 'reserved'
                      ? 'badge-blue'
                      : 'badge-gold'
                  }`}
                >
                  {t.status}
                </span>
              </div>

              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                {t.zone} • <Users size={12} style={{ verticalAlign: 'middle' }} /> {t.capacity} seats
                <br />
                Active Orders: <strong>{t.active_orders_count || 0}</strong>
              </div>

              <label className="input-label">Update Table Status</label>
              <select
                className="select"
                value={t.status}
                onChange={(e) => updateTableStatus(t.id, e.target.value)}
                style={{ marginBottom: 10 }}
              >
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="reserved">Reserved</option>
                <option value="cleaning">Cleaning</option>
              </select>

              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
                onClick={() => {
                  setAssistTable(t);
                  setAssistItems([]);
                }}
              >
                <Plus size={15} /> Assist Customer Order
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Active Customer Orders */}
      <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Active Customer Orders ({orders.length})</h2>
      <div className="glass-panel table-wrap" style={{ padding: 16 }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Order #</th>
              <th>Table</th>
              <th>Items</th>
              <th>Kitchen Status</th>
              <th>Payment</th>
              <th>Total</th>
              <th>Waiter Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>
                  <strong>{o.order_number}</strong>
                </td>
                <td>
                  <span className="badge badge-gold">
                    {o.table_number} ({o.zone})
                  </span>
                </td>
                <td>
                  {(o.items || []).map((i) => `${i.item_name} ×${i.quantity}`).join(', ')}
                </td>
                <td>
                  <span className={`badge ${o.status === 'ready' ? 'badge-green' : 'badge-orange'}`}>
                    {o.status}
                  </span>
                </td>
                <td>
                  <span className={`badge ${o.payment_status === 'paid' ? 'badge-green' : 'badge-red'}`}>
                    {o.payment_status}
                  </span>
                </td>
                <td>{formatCurrency(o.total_amount)}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {o.status === 'ready' && (
                      <button type="button" className="btn btn-success btn-sm" onClick={() => markOrderServed(o.id)}>
                        <CheckCircle2 size={14} /> Served
                      </button>
                    )}
                    {o.payment_status !== 'paid' && (
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => markOrderCashPaid(o.id)}>
                        <Banknote size={14} /> Confirm Paid
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24 }}>
                  No active orders pending service.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Assist Order Modal */}
      {assistTable && (
        <div className="modal-backdrop" onClick={() => setAssistTable(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 680 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ fontSize: '1.4rem' }}>
                Assist Order — <span className="text-gradient">Table {assistTable.table_number}</span>
              </h2>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setAssistTable(null)}>
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                gap: 10,
                maxHeight: 260,
                overflowY: 'auto',
                marginBottom: 16
              }}
            >
              {menuItems.map((food) => (
                <button
                  key={food.id}
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ justifyContent: 'space-between', textAlign: 'left' }}
                  onClick={() => addAssistItem(food)}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{food.name}</span>
                  <span>{formatCurrency(food.price)}</span>
                </button>
              ))}
            </div>

            <form onSubmit={submitAssistOrder} style={{ display: 'grid', gap: 12 }}>
              <div className="glass-panel" style={{ padding: 12 }}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>Selected Items:</div>
                {assistItems.length === 0 ? (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>Tap dishes above to add them.</div>
                ) : (
                  assistItems.map((item) => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span>
                        {item.name} ×{item.quantity}
                      </span>
                      <span>{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))
                )}
              </div>

              <input
                className="input"
                placeholder="Guest request / chef notes..."
                value={assistNotes}
                onChange={(e) => setAssistNotes(e.target.value)}
              />

              <button type="submit" className="btn btn-primary" disabled={assistItems.length === 0}>
                Send Assisted Order to Kitchen
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
