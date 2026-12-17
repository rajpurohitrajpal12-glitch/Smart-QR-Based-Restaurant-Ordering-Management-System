import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  QrCode,
  ShoppingBag,
  UtensilsCrossed,
  ChefHat,
  ConciergeBell,
  ShieldCheck,
  Star,
  Clock,
  LogIn,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { user, logoutSession, activeTable, cartCount, setCartOpen, setQrModalOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { to: '/', label: 'Menu', icon: UtensilsCrossed },
    { to: '/orders', label: 'Track Orders', icon: Clock },
    { to: '/reviews', label: 'Reviews', icon: Star },
    { to: '/kitchen', label: 'Kitchen', icon: ChefHat },
    { to: '/waiter', label: 'Waiter', icon: ConciergeBell },
    { to: '/admin', label: 'Admin', icon: ShieldCheck }
  ];

  return (
    <header className="navbar no-print">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo">
          <div className="brand-icon-3d">
            <QrCode size={22} strokeWidth={2.3} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.1 }}>
              Ember <span className="text-gradient">&amp; Gold</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Smart QR Dining OS</div>
          </div>
        </Link>

        <nav className="nav-links">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setQrModalOpen(true)}
            title="Scan or switch restaurant table QR"
          >
            <QrCode size={16} />
            <span>{activeTable ? `Table ${activeTable.table_number}` : 'Scan Table QR'}</span>
          </button>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setCartOpen(true)}
            aria-label="Open Cart"
          >
            <ShoppingBag size={16} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span
                style={{
                  background: '#150d08',
                  color: '#ffd166',
                  borderRadius: 99,
                  padding: '1px 7px',
                  fontSize: '0.75rem',
                  fontWeight: 700
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-gold" style={{ display: 'inline-flex' }}>
                {user.role}: {user.name.split(' ')[0]}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  logoutSession();
                  navigate('/');
                }}
                title="Logout"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-ghost btn-sm">
              <LogIn size={15} />
              <span>Login</span>
            </Link>
          )}

          <button
            type="button"
            className="btn btn-ghost btn-sm mobile-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            padding: '12px 20px 18px',
            borderTop: '1px solid var(--border-gold)',
            background: 'rgba(14, 10, 7, 0.96)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8
          }}
        >
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
