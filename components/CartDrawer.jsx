import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, QrCode } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../services/api';

export default function CartDrawer({ onProceedCheckout }) {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    cartTax,
    cartTotal,
    activeTable,
    setQrModalOpen
  } = useApp();
  const [notes, setNotes] = useState('');

  if (!cartOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={20} color="#ffd166" />
            <h2 style={{ fontSize: '1.35rem' }}>Your Table Cart</h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setCartOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '10px 14px',
            marginBottom: 16,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>DINING TABLE</div>
            <div style={{ fontWeight: 700, color: 'var(--accent-amber)' }}>
              {activeTable ? `Table ${activeTable.table_number} (${activeTable.zone})` : 'No table selected'}
            </div>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setQrModalOpen(true)}>
            <QrCode size={14} /> {activeTable ? 'Switch' : 'Select'}
          </button>
        </div>

        {cart.length === 0 ? (
          <div style={{ flex: 1, display: 'grid', placeItems: 'center', textAlign: 'center', color: 'var(--text-muted)' }}>
            <div>
              <ShoppingBag size={44} style={{ opacity: 0.4, marginBottom: 10 }} />
              <p>Your plate is empty.</p>
              <p style={{ fontSize: '0.85rem', marginTop: 4 }}>Add signature dishes from our menu to begin ordering.</p>
            </div>
          </div>
        ) : (
          <>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    gap: 12,
                    padding: 12,
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-soft)'
                  }}
                >
                  <img
                    src={item.image_url}
                    alt={item.name}
                    style={{ width: 62, height: 62, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{item.name}</div>
                    <div style={{ color: 'var(--accent-gold)', fontSize: '0.85rem', fontWeight: 600 }}>
                      {formatCurrency(item.price)} × {item.quantity} = {formatCurrency(item.price * item.quantity)}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '4px 8px' }}
                        onClick={() => updateCartQty(item.id, -1)}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.quantity}</span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '4px 8px' }}
                        onClick={() => updateCartQty(item.id, 1)}
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        style={{ padding: '4px 8px', marginLeft: 'auto' }}
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 14 }}>
              <label className="input-label">Chef Instructions / Allergies (optional)</label>
              <textarea
                className="textarea"
                rows={2}
                placeholder="Less spicy, extra garlic dip, serve starters first..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div
              style={{
                marginTop: 16,
                paddingTop: 14,
                borderTop: '1px solid var(--border-gold)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>{formatCurrency(cartSubtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>GST &amp; Culinary Tax (5%)</span>
                <span>{formatCurrency(cartTax)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: 'var(--accent-amber)',
                  marginTop: 4
                }}
              >
                <span>Total Bill</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 12 }}
                onClick={() => {
                  setCartOpen(false);
                  onProceedCheckout(notes);
                }}
              >
                <span>Proceed to Checkout &amp; Pay</span>
                <ArrowRight size={17} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
