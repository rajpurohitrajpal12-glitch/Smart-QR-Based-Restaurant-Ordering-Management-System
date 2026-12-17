import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ChefHat,
  CheckCircle2,
  XCircle,
  Flame,
  Clock,
  RefreshCw,
  Bell,
  Lock
} from 'lucide-react';
import { apiRequest, formatCurrency, subscribeOrderStream } from '../services/api';
import { useApp } from '../context/AppContext';

export default function KitchenDashboard() {
  const { user, notify } = useApp();
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('active');
  const [loading, setLoading] = useState(true);

  const isAuthorized = user && ['kitchen', 'admin'].includes(user.role);

  const fetchOrders = useCallback(async () => {
    if (!isAuthorized) return;
    setLoading(true);
    try {
      const res = await apiRequest('/orders');
      setOrders(res.orders || []);
    } catch (err) {
      notify(err.message || 'Failed to load kitchen orders', 'error');
    } finally {
      setLoading(false);
    }
  }, [isAuthorized]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  useEffect(() => {
    if (!isAuthorized) return;
    const unsub = subscribeOrderStream((evt, payload) => {
      if (evt === 'order_created') {
        notify(`New Order #${payload.order_number} for Table ${payload.table_number}!`, 'success');
        fetchOrders();
      } else if (evt === 'order_updated' || evt === 'payment_updated') {
        fetchOrders();
      }
    });
    return unsub;
  }, [isAuthorized, fetchOrders]);

  const updateOrderStatus = async (orderId, status, rejectionReason = null) => {
    try {
      await apiRequest(`/orders/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status, rejection_reason: rejectionReason })
      });
      notify(`Order updated to ${status.toUpperCase()}`, 'success');
      fetchOrders();
    } catch (err) {
      notify(err.message || 'Failed to update status', 'error');
    }
  };

  if (!isAuthorized) {
    return (
      <div className="container page-section" style={{ maxWidth: 560, textAlign: 'center' }}>
        <div className="glass-panel" style={{ padding: 36 }}>
          <Lock size={44} color="#ffd166" style={{ marginBottom: 12 }} />
          <h1 style={{ fontSize: '1.8rem' }}>Kitchen Display System</h1>
          <p style={{ color: 'var(--text-muted)', margin: '10px 0 20px' }}>
            Sign in with a <strong>Kitchen</strong> or <strong>Admin</strong> account to manage live culinary orders.
          </p>
          <Link to="/login" className="btn btn-primary">
            Sign In to Kitchen Portal
          </Link>
        </div>
      </div>
    );
  }

  const counts = {
    pending: orders.filter((o) => o.status === 'pending').length,
    received: orders.filter((o) => o.status === 'received').length,
    preparing: orders.filter((o) => o.status === 'preparing').length,
    ready: orders.filter((o) => o.status === 'ready').length
  };

  const visibleOrders = orders.filter((o) => {
    if (filter === 'active') return ['pending', 'received', 'preparing', 'ready'].includes(o.status);
    if (filter === 'all') return true;
    return o.status === filter;
  });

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
          <span className="badge badge-orange">
            <Bell size={13} /> Live Kitchen Display (SSE)
          </span>
          <h1 style={{ fontSize: '2.1rem', marginTop: 6 }}>
            Kitchen <span className="text-gradient">Order Queue</span>
          </h1>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={fetchOrders}>
          <RefreshCw size={15} /> Sync Orders
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid-stats" style={{ marginBottom: 22 }}>
        {[
          { label: 'New Pending', val: counts.pending, badge: 'badge-orange' },
          { label: 'Order Received', val: counts.received, badge: 'badge-blue' },
          { label: 'Preparing Now', val: counts.preparing, badge: 'badge-gold' },
          { label: 'Ready to Serve', val: counts.ready, badge: 'badge-green' }
        ].map((k) => (
          <div key={k.label} className="card-3d" style={{ padding: 18 }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>{k.label}</div>
            <div style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--accent-amber)', marginTop: 4 }}>
              {k.val}
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
        {[
          ['active', 'Active Queue'],
          ['pending', `Pending (${counts.pending})`],
          ['received', `Received (${counts.received})`],
          ['preparing', `Preparing (${counts.preparing})`],
          ['ready', `Ready (${counts.ready})`],
          ['completed', 'Completed'],
          ['all', 'All Orders']
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`btn btn-sm ${filter === key ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="glass-panel" style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading live kitchen tickets...
        </div>
      ) : visibleOrders.length === 0 ? (
        <div className="glass-panel" style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
          <ChefHat size={42} style={{ opacity: 0.45, marginBottom: 10 }} />
          <p>No orders in this queue right now.</p>
        </div>
      ) : (
        <div className="grid-menu">
          {visibleOrders.map((order) => (
            <article key={order.id} className="card-3d" style={{ padding: 20, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge badge-gold">Table {order.table_number}</span>
                    <span style={{ fontWeight: 700, fontSize: '1.05rem' }}>#{order.order_number}</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {order.zone} • {order.customer_name}
                  </div>
                </div>
                <span
                  className={`badge ${
                    order.status === 'pending'
                      ? 'badge-orange'
                      : order.status === 'preparing'
                      ? 'badge-gold'
                      : order.status === 'ready' || order.status === 'completed'
                      ? 'badge-green'
                      : order.status === 'rejected'
                      ? 'badge-red'
                      : 'badge-blue'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div
                style={{
                  margin: '14px 0',
                  padding: '12px 0',
                  borderTop: '1px solid var(--border-soft)',
                  borderBottom: '1px solid var(--border-soft)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  flex: 1
                }}
              >
                {(order.items || []).map((item) => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
                    <span>
                      <strong style={{ color: 'var(--accent-amber)', marginRight: 6 }}>{item.quantity}×</strong>
                      {item.item_name}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>{formatCurrency(item.total_price)}</span>
                  </div>
                ))}

                {order.special_notes && (
                  <div
                    style={{
                      marginTop: 6,
                      padding: '8px 10px',
                      borderRadius: 8,
                      background: 'rgba(255, 107, 26, 0.12)',
                      fontSize: '0.82rem',
                      color: '#ffb991'
                    }}
                  >
                    Note: {order.special_notes}
                  </div>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  marginBottom: 12
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={13} /> {new Date(order.created_at).toLocaleTimeString()}
                </span>
                <strong>{formatCurrency(order.total_amount)}</strong>
              </div>

              {/* Kitchen Workflow Actions */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {order.status === 'pending' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                      onClick={() => updateOrderStatus(order.id, 'received')}
                    >
                      <CheckCircle2 size={15} /> Accept
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => updateOrderStatus(order.id, 'rejected', 'Kitchen capacity / unavailable')}
                    >
                      <XCircle size={15} /> Reject
                    </button>
                  </>
                )}

                {order.status === 'received' && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => updateOrderStatus(order.id, 'preparing')}
                  >
                    <Flame size={15} /> Start Preparing
                  </button>
                )}

                {order.status === 'preparing' && (
                  <button
                    type="button"
                    className="btn btn-success btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => updateOrderStatus(order.id, 'ready')}
                  >
                    <CheckCircle2 size={15} /> Mark Ready
                  </button>
                )}

                {order.status === 'ready' && (
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => updateOrderStatus(order.id, 'completed')}
                  >
                    <CheckCircle2 size={15} /> Mark Completed
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
