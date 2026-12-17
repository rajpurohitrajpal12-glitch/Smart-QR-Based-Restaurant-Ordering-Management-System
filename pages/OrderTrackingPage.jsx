import React, { useEffect, useState, useCallback } from 'react';
import {
  Clock,
  CheckCircle2,
  ChefHat,
  BellRing,
  Receipt,
  Search,
  RefreshCw,
  CreditCard,
  XCircle
} from 'lucide-react';
import { apiRequest, formatCurrency, subscribeOrderStream } from '../services/api';
import { useApp } from '../context/AppContext';
import ReceiptModal from '../components/ReceiptModal';

const STATUS_STEPS = [
  { key: 'received', label: 'Order Received', icon: BellRing },
  { key: 'preparing', label: 'Preparing', icon: ChefHat },
  { key: 'ready', label: 'Ready to Serve', icon: CheckCircle2 },
  { key: 'completed', label: 'Completed', icon: CheckCircle2 }
];

function getStepIndex(status) {
  if (status === 'pending') return 0;
  const idx = STATUS_STEPS.findIndex((s) => s.key === status);
  return idx === -1 ? 0 : idx;
}

export default function OrderTrackingPage({ initialOrderNumber = '' }) {
  const { activeTable, trackedOrderNumbers, rememberOrderNumber, user, notify } = useApp();
  const [orders, setOrders] = useState([]);
  const [lookupNumber, setLookupNumber] = useState(initialOrderNumber);
  const [loading, setLoading] = useState(true);
  const [activeReceipt, setActiveReceipt] = useState(null);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeTable?.id) params.set('tableId', activeTable.id);
      if (trackedOrderNumbers.length) params.set('orderNumbers', trackedOrderNumbers.join(','));

      const query = params.toString() ? `?${params.toString()}` : '';
      const res = await apiRequest(`/orders${query}`);
      setOrders(res.orders || []);
    } catch (err) {
      notify(err.message || 'Unable to load orders', 'error');
    } finally {
      setLoading(false);
    }
  }, [activeTable?.id, trackedOrderNumbers, user?.id]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  useEffect(() => {
    const unsub = subscribeOrderStream((evt, payload) => {
      if (evt === 'order_created' || evt === 'order_updated' || evt === 'payment_updated') {
        loadOrders();
      }
    });
    return unsub;
  }, [loadOrders]);

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!lookupNumber.trim()) return;
    try {
      const res = await apiRequest(`/orders/${encodeURIComponent(lookupNumber.trim())}`);
      rememberOrderNumber(res.order.order_number);
      setLookupNumber('');
      notify(`Tracking order ${res.order.order_number}`, 'success');
    } catch (err) {
      notify(err.message || 'Order not found', 'error');
    }
  };

  const handleViewReceipt = async (orderId) => {
    try {
      const res = await apiRequest(`/payments/receipt/${orderId}`);
      setActiveReceipt(res.receipt);
    } catch (err) {
      notify(err.message || 'Could not load receipt', 'error');
    }
  };

  const handlePayNow = async (orderId, method) => {
    try {
      const res = await apiRequest('/payments/checkout', {
        method: 'POST',
        body: JSON.stringify({ order_id: orderId, payment_method: method })
      });
      notify('Payment confirmed! Receipt generated.', 'success');
      setActiveReceipt(res.receipt);
      loadOrders();
    } catch (err) {
      notify(err.message || 'Payment failed', 'error');
    }
  };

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
          <span className="badge badge-gold">Real-Time SSE Updates</span>
          <h1 style={{ fontSize: '2.1rem', marginTop: 6 }}>
            Live Order <span className="text-gradient">Tracking &amp; History</span>
          </h1>
        </div>

        <form onSubmit={handleLookup} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              className="input"
              style={{ paddingLeft: 36, minWidth: 230 }}
              placeholder="Track Order # e.g. ORD-1004"
              value={lookupNumber}
              onChange={(e) => setLookupNumber(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-sm">
            Track Order
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={loadOrders}>
            <RefreshCw size={15} /> Refresh
          </button>
        </form>
      </div>

      {loading ? (
        <div className="glass-panel" style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
          Fetching live kitchen status...
        </div>
      ) : orders.length === 0 ? (
        <div className="glass-panel" style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
          <Clock size={40} style={{ opacity: 0.45, marginBottom: 10 }} />
          <p>No active or previous orders found for your current table/session.</p>
          <p style={{ fontSize: '0.88rem', marginTop: 4 }}>
            Try tracking a seeded order like <strong>ORD-1004</strong> or place a fresh order from the Menu.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {orders.map((order) => {
            const stepIdx = getStepIndex(order.status);
            const isRejected = order.status === 'rejected' || order.status === 'cancelled';
            return (
              <div key={order.id} className="card-3d" style={{ padding: 22 }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    borderBottom: '1px solid var(--border-soft)',
                    paddingBottom: 14
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <h2 style={{ fontSize: '1.3rem' }}>#{order.order_number}</h2>
                      <span className="badge badge-gold">Table {order.table_number}</span>
                      <span className={`badge ${order.payment_status === 'paid' ? 'badge-green' : 'badge-orange'}`}>
                        Payment: {order.payment_status}
                      </span>
                      <span className={`badge ${isRejected ? 'badge-red' : 'badge-blue'}`}>
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      Guest: {order.customer_name} • Placed: {new Date(order.created_at).toLocaleString()}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-amber)' }}>
                      {formatCurrency(order.total_amount)}
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handleViewReceipt(order.id)}
                      >
                        <Receipt size={14} /> Digital Receipt
                      </button>
                      {order.payment_status !== 'paid' && !isRejected && (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => handlePayNow(order.id, 'upi')}
                        >
                          <CreditCard size={14} /> Pay Now (UPI Test)
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {isRejected ? (
                  <div
                    style={{
                      marginTop: 14,
                      padding: 14,
                      borderRadius: 12,
                      background: 'rgba(231,76,60,0.12)',
                      border: '1px solid rgba(231,76,60,0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10
                    }}
                  >
                    <XCircle size={20} color="#ff8e83" />
                    <span>
                      Order was {order.status}. {order.rejection_reason ? `Reason: ${order.rejection_reason}` : ''}
                    </span>
                  </div>
                ) : (
                  <div className="tracker-steps">
                    {STATUS_STEPS.map((step, i) => {
                      const StepIcon = step.icon;
                      const isDone = order.status === 'completed' ? true : i < stepIdx;
                      const isActive = order.status !== 'completed' && i === stepIdx;
                      return (
                        <div
                          key={step.key}
                          className={`tracker-step ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}`}
                        >
                          <StepIcon size={20} style={{ marginBottom: 6 }} />
                          <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{step.label}</div>
                          <div style={{ fontSize: '0.72rem', opacity: 0.78 }}>
                            {isDone ? 'Done' : isActive ? (order.status === 'pending' ? 'Awaiting Kitchen' : 'In Progress') : 'Pending'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {(order.items || []).map((item) => (
                    <span key={item.id} className="badge badge-gold" style={{ padding: '6px 12px' }}>
                      {item.item_name} ×{item.quantity} ({formatCurrency(item.total_price)})
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ReceiptModal receipt={activeReceipt} onClose={() => setActiveReceipt(null)} />
    </div>
  );
}
