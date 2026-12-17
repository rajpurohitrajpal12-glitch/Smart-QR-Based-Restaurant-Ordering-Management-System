import React from 'react';
import { X, Printer, CheckCircle2, Clock } from 'lucide-react';
import { formatCurrency } from '../services/api';

export default function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;
  const { order, items = [], payment } = receipt;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 540 }}>
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <span className="badge badge-gold">Digital Restaurant Receipt</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>
              <Printer size={15} /> Print / PDF
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div
          style={{
            padding: 20,
            borderRadius: 16,
            background: 'rgba(12, 8, 6, 0.9)',
            border: '1px dashed rgba(245, 176, 65, 0.45)'
          }}
        >
          <div style={{ textAlign: 'center', borderBottom: '1px solid var(--border-soft)', paddingBottom: 14 }}>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--accent-amber)' }}>
              {order.restaurant_name || 'Ember & Gold Kitchen'}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {order.restaurant_address || '42 Saffron Boulevard, Bengaluru'}
            </p>
            <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-orange">Order #{order.order_number}</span>
              <span className="badge badge-gold">Table {order.table_number}</span>
              <span className={`badge ${order.payment_status === 'paid' ? 'badge-green' : 'badge-orange'}`}>
                {order.payment_status === 'paid' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                {order.payment_status.toUpperCase()}
              </span>
            </div>
          </div>

          <div style={{ padding: '14px 0', borderBottom: '1px solid var(--border-soft)' }}>
            {items.map((item) => (
              <div
                key={item.id}
                style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.92rem' }}
              >
                <span>
                  {item.item_name} <strong style={{ color: 'var(--accent-amber)' }}>×{item.quantity}</strong>
                </span>
                <span>{formatCurrency(item.total_price)}</span>
              </div>
            ))}
          </div>

          <div style={{ paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.92rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span>GST (5%)</span>
              <span>{formatCurrency(order.tax_amount)}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 700,
                fontSize: '1.15rem',
                color: 'var(--accent-amber)',
                marginTop: 4
              }}
            >
              <span>Grand Total</span>
              <span>{formatCurrency(order.total_amount)}</span>
            </div>
          </div>

          {payment && (
            <div
              style={{
                marginTop: 14,
                paddingTop: 12,
                borderTop: '1px solid var(--border-soft)',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                display: 'grid',
                gap: 4
              }}
            >
              <div>Receipt No: {payment.receipt_number}</div>
              <div>Transaction ID: {payment.transaction_id}</div>
              <div>
                Method: {payment.payment_method.toUpperCase()} ({payment.payment_gateway})
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
