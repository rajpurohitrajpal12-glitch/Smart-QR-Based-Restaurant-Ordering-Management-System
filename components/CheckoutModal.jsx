import React, { useEffect, useState } from 'react';
import { X, CreditCard, Smartphone, Banknote, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { apiRequest, formatCurrency } from '../services/api';
import { useApp } from '../context/AppContext';

export default function CheckoutModal({ open, onClose, initialNotes = '', onOrderPlaced }) {
  const {
    user,
    cart,
    cartSubtotal,
    cartTax,
    cartTotal,
    activeTable,
    clearCart,
    rememberOrderNumber,
    notify,
    setActiveTable
  } = useApp();

  const [tables, setTables] = useState([]);
  const [selectedTableId, setSelectedTableId] = useState(activeTable?.id || '');
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [specialNotes, setSpecialNotes] = useState(initialNotes);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('diner@okaxis');
  const [cardLast4, setCardLast4] = useState('4242');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setSpecialNotes(initialNotes);
  }, [initialNotes]);

  useEffect(() => {
    if (activeTable?.id) setSelectedTableId(activeTable.id);
  }, [activeTable]);

  useEffect(() => {
    if (!open) return;
    apiRequest('/tables')
      .then((res) => {
        setTables(res.tables || []);
        if (!selectedTableId && res.tables?.length) {
          setSelectedTableId(res.tables[0].id);
        }
      })
      .catch(() => {});
  }, [open]);

  if (!open) return null;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!selectedTableId) {
      notify('Please select your dining table first.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const orderPayload = {
        table_id: Number(selectedTableId),
        customer_name: customerName.trim() || undefined,
        special_notes: specialNotes.trim() || undefined,
        payment_method: paymentMethod,
        pay_now: paymentMethod !== 'cash',
        items: cart.map((item) => ({
          food_item_id: item.id,
          quantity: item.quantity
        }))
      };

      const orderRes = await apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify(orderPayload)
      });

      const createdOrder = orderRes.order;

      // Also verify/fetch digital receipt via checkout endpoint for UPI/Online/Card test mode
      const payRes = await apiRequest('/payments/checkout', {
        method: 'POST',
        body: JSON.stringify({
          order_id: createdOrder.id,
          payment_method: paymentMethod
        })
      });

      const chosenTable = tables.find((t) => Number(t.id) === Number(selectedTableId));
      if (chosenTable) setActiveTable(chosenTable);

      rememberOrderNumber(createdOrder.order_number);
      clearCart();
      notify(`Order ${createdOrder.order_number} sent to Kitchen!`, 'success');
      onOrderPlaced(createdOrder, payRes.receipt);
      onClose();
    } catch (err) {
      notify(err.message || 'Failed to place order', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 640 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h2 style={{ fontSize: '1.5rem' }}>
              Confirm Order &amp; <span className="text-gradient">Smart Checkout</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Test Mode Payment Gateway • Instant Kitchen Dispatch
            </p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="grid-2">
            <div>
              <label className="input-label">Dining Table</label>
              <select
                className="select"
                value={selectedTableId}
                onChange={(e) => setSelectedTableId(e.target.value)}
                required
              >
                <option value="">Select Table...</option>
                {tables.map((t) => (
                  <option key={t.id} value={t.id}>
                    Table {t.table_number} — {t.zone} ({t.capacity} seats)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="input-label">Guest Name</label>
              <input
                className="input"
                placeholder="Enter your name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="input-label">Special Notes for Chef</label>
            <input
              className="input"
              placeholder="Any spice preference or plating request"
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
            />
          </div>

          <div>
            <label className="input-label">Select Payment Method (Test Mode)</label>
            <div className="grid-3" style={{ gap: 10 }}>
              {[
                { id: 'upi', label: 'UPI Instant', icon: Smartphone, sub: 'GPay / PhonePe' },
                { id: 'online', label: 'Online / Card', icon: CreditCard, sub: 'SmartPay Test' },
                { id: 'cash', label: 'Cash at Table', icon: Banknote, sub: 'Pay Waiter' }
              ].map(({ id, label, icon: Icon, sub }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPaymentMethod(id)}
                  className="card-3d"
                  style={{
                    padding: 12,
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderColor: paymentMethod === id ? 'var(--accent-gold)' : 'var(--border-soft)',
                    background:
                      paymentMethod === id
                        ? 'linear-gradient(145deg, rgba(255,107,26,0.22), rgba(245,176,65,0.12))'
                        : undefined
                  }}
                >
                  <Icon size={18} color={paymentMethod === id ? '#ffd166' : '#b8a38f'} />
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: 6 }}>{label}</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{sub}</div>
                </button>
              ))}
            </div>
          </div>

          {paymentMethod === 'upi' && (
            <div
              className="glass-panel"
              style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}
            >
              <div style={{ background: '#fff', padding: 8, borderRadius: 10 }}>
                <QRCodeSVG value={`upi://pay?pa=embergold@icici&pn=EmberGold&am=${cartTotal}`} size={86} />
              </div>
              <div style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--accent-amber)', fontWeight: 600 }}>
                  TEST MODE UPI COLLECT
                </div>
                <input
                  className="input"
                  style={{ marginTop: 6 }}
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@upi"
                />
              </div>
            </div>
          )}

          {paymentMethod === 'online' && (
            <div className="glass-panel" style={{ padding: 14 }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-amber)', fontWeight: 600, marginBottom: 8 }}>
                SMARTPAY TEST CARD GATEWAY
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <input className="input" value={`4111 •••• •••• ${cardLast4}`} onChange={(e) => setCardLast4(e.target.value.slice(-4))} />
                <input className="input" defaultValue="12/29  •  CVV 888" readOnly />
              </div>
            </div>
          )}

          <div
            className="glass-panel"
            style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.92rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
              <span>{formatCurrency(cartSubtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span>GST (5%)</span>
              <span>{formatCurrency(cartTax)}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 700,
                fontSize: '1.15rem',
                color: 'var(--accent-amber)',
                borderTop: '1px solid var(--border-soft)',
                paddingTop: 8
              }}
            >
              <span>Total Payable</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
            <ShieldCheck size={18} />
            <span>
              {submitting
                ? 'Processing Order...'
                : paymentMethod === 'cash'
                ? `Place Order (${formatCurrency(cartTotal)} Cash)`
                : `Pay ${formatCurrency(cartTotal)} & Place Order`}
            </span>
            <CheckCircle2 size={17} />
          </button>
        </form>
      </div>
    </div>
  );
}
