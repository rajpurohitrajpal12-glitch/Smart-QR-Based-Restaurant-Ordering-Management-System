import React, { useEffect, useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import {
  Search,
  Sparkles,
  Flame,
  Leaf,
  Clock,
  Star,
  Plus,
  Minus,
  QrCode,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import Hero3DScene from '../components/Hero3DScene';
import { apiRequest, formatCurrency } from '../services/api';
import { useApp } from '../context/AppContext';

export default function MenuPage() {
  const { token } = useParams();
  const {
    activeTable,
    identifyTableByToken,
    cart,
    addToCart,
    updateCartQty,
    setQrModalOpen,
    setCartOpen,
    notify
  } = useApp();

  const [restaurant, setRestaurant] = useState(null);
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);

  // Auto-identify table when visiting /table/:token from scanned QR
  useEffect(() => {
    if (token) {
      identifyTableByToken(token).catch((err) => {
        notify(err.message || 'QR code invalid or expired', 'error');
      });
    }
  }, [token]);

  useEffect(() => {
    setLoading(true);
    apiRequest('/menu')
      .then((res) => {
        setRestaurant(res.restaurant);
        setCategories(res.categories || []);
        setItems(res.items || []);
      })
      .catch((err) => notify(err.message || 'Failed to load menu', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (selectedCategory !== 'all' && Number(item.category_id) !== Number(selectedCategory)) {
        return false;
      }
      if (vegOnly && !item.is_veg) return false;
      if (spicyOnly && !item.is_spicy) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.trim().toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          (item.description || '').toLowerCase().includes(q) ||
          (item.category_name || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [items, selectedCategory, vegOnly, spicyOnly, searchTerm]);

  const getCartQty = (id) => cart.find((c) => c.id === id)?.quantity || 0;

  return (
    <div>
      {/* Hero Showcase with Interactive 3D Scene */}
      <section className="container">
        <div className="hero-grid">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <span className="badge badge-gold">
                <Sparkles size={13} /> Smart QR Dining Experience
              </span>
              {activeTable && (
                <span className="badge badge-green">
                  Table {activeTable.table_number} • {activeTable.zone}
                </span>
              )}
            </div>

            <h1 className="hero-title">
              Scan, Order &amp; Savor <br />
              <span className="text-gradient">Zero Wait Gastronomy</span>
            </h1>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: 540, marginBottom: 24 }}>
              {restaurant?.tagline ||
                'Experience seamless table-side QR ordering with live 3D culinary previews, real-time kitchen tracking, and instant digital billing.'}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a href="#menu-catalog" className="btn btn-primary">
                <span>Explore Live Menu</span>
                <ArrowRight size={17} />
              </a>
              <button type="button" className="btn btn-outline" onClick={() => setQrModalOpen(true)}>
                <QrCode size={17} />
                <span>{activeTable ? `Switch Table (${activeTable.table_number})` : 'Scan Table QR'}</span>
              </button>
              {cart.length > 0 && (
                <button type="button" className="btn btn-ghost" onClick={() => setCartOpen(true)}>
                  <ShoppingBag size={17} />
                  <span>View Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
                </button>
              )}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: 12,
                marginTop: 28,
                maxWidth: 520
              }}
            >
              {[
                { label: 'Instant Kitchen Sync', value: 'Live SSE' },
                { label: 'Curated Dishes', value: `${items.length || 16}+ Items` },
                { label: 'Guest Rating', value: '4.9 ★' }
              ].map((stat) => (
                <div key={stat.label} className="glass-panel" style={{ padding: '12px 14px' }}>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-amber)' }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <Hero3DScene tableLabel={activeTable ? `Table ${activeTable.table_number}` : 'Scan QR'} />
        </div>
      </section>

      {/* Menu Catalog Section */}
      <section id="menu-catalog" className="container page-section">
        <div
          className="glass-panel"
          style={{
            padding: 18,
            marginBottom: 24,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 14,
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: 420 }}>
            <Search
              size={17}
              style={{
                position: 'absolute',
                left: 13,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            />
            <input
              className="input"
              style={{ paddingLeft: 38 }}
              placeholder="Search dishes, ingredients, biryani, truffle..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className={`btn btn-sm ${vegOnly ? 'btn-success' : 'btn-outline'}`}
              onClick={() => setVegOnly((v) => !v)}
            >
              <Leaf size={15} /> Pure Veg
            </button>
            <button
              type="button"
              className={`btn btn-sm ${spicyOnly ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSpicyOnly((v) => !v)}
            >
              <Flame size={15} /> Chef Spicy
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 12, marginBottom: 22 }}>
          <button
            type="button"
            className={`btn btn-sm ${selectedCategory === 'all' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Dishes ({items.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`btn btn-sm ${Number(selectedCategory) === cat.id ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="glass-panel" style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
            Loading Ember &amp; Gold live culinary menu...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="glass-panel" style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
            No dishes match your filter. Try clearing search or dietary filters.
          </div>
        ) : (
          <div className="grid-menu">
            {filteredItems.map((item) => {
              const qty = getCartQty(item.id);
              return (
                <div key={item.id} className="card-3d-wrap">
                  <article className="card-3d" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ position: 'relative', height: 196, overflow: 'hidden', background: '#140c08' }}>
                      <img
                        src={item.image_url}
                        alt={item.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.45s ease'
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          top: 10,
                          left: 10,
                          right: 10,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <span className={`badge ${item.is_veg ? 'badge-green' : 'badge-orange'}`}>
                          {item.is_veg ? '● Veg' : '▲ Non-Veg'}
                        </span>
                        <span className="badge badge-gold">
                          <Star size={12} fill="#ffd166" /> {Number(item.rating || 4.8).toFixed(1)}
                        </span>
                      </div>
                      {item.is_featured ? (
                        <span
                          className="badge badge-gold"
                          style={{ position: 'absolute', bottom: 10, left: 10 }}
                        >
                          <Sparkles size={11} /> Chef Signature
                        </span>
                      ) : null}
                    </div>

                    <div style={{ padding: 18, display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <div style={{ fontSize: '0.74rem', color: 'var(--accent-gold)', fontWeight: 600 }}>
                        {item.category_name}
                      </div>
                      <h3 style={{ fontSize: '1.18rem', marginTop: 3, marginBottom: 6 }}>{item.name}</h3>
                      <p
                        style={{
                          color: 'var(--text-muted)',
                          fontSize: '0.86rem',
                          flex: 1,
                          marginBottom: 14
                        }}
                      >
                        {item.description}
                      </p>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: 14,
                          fontSize: '0.8rem',
                          color: 'var(--text-muted)'
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                          <Clock size={14} color="#f5b041" /> {item.prep_time_mins} mins
                        </span>
                        {item.is_spicy ? (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#ff8e5c' }}>
                            <Flame size={14} /> Spiced
                          </span>
                        ) : null}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                        <div style={{ fontSize: '1.22rem', fontWeight: 700, color: 'var(--accent-amber)' }}>
                          {formatCurrency(item.price)}
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => addToCart(item, 1)}
                          >
                            <Plus size={16} /> Add to Cart
                          </button>
                        ) : (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              style={{ padding: '6px 9px' }}
                              onClick={() => updateCartQty(item.id, -1)}
                            >
                              <Minus size={14} />
                            </button>
                            <span style={{ fontWeight: 700, minWidth: 18, textAlign: 'center' }}>{qty}</span>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              style={{ padding: '6px 9px' }}
                              onClick={() => updateCartQty(item.id, 1)}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
