import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ChefHat, ConciergeBell, User, LogIn, UserPlus } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useApp } from '../context/AppContext';

const DEMO_ACCOUNTS = [
  { role: 'admin', label: 'Admin Manager', email: 'admin@embergold.com', pass: 'Admin@123', redirect: '/admin', icon: ShieldCheck },
  { role: 'kitchen', label: 'Kitchen Chef', email: 'kitchen@embergold.com', pass: 'Kitchen@123', redirect: '/kitchen', icon: ChefHat },
  { role: 'waiter', label: 'Floor Waiter', email: 'waiter@embergold.com', pass: 'Waiter@123', redirect: '/waiter', icon: ConciergeBell },
  { role: 'customer', label: 'Guest Diner', email: 'customer@embergold.com', pass: 'Customer@123', redirect: '/', icon: User }
];

export default function LoginPage() {
  const { loginSession, notify } = useApp();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload =
        mode === 'login'
          ? { email: form.email, password: form.password }
          : { name: form.name, email: form.email, password: form.password, phone: form.phone };

      const res = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      loginSession(res.token, res.user);
      notify(`Welcome, ${res.user.name} (${res.user.role})`, 'success');

      if (res.user.role === 'admin') navigate('/admin');
      else if (res.user.role === 'kitchen') navigate('/kitchen');
      else if (res.user.role === 'waiter') navigate('/waiter');
      else navigate('/');
    } catch (err) {
      notify(err.message || 'Authentication failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (acct) => {
    setLoading(true);
    try {
      const res = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: acct.email, password: acct.pass })
      });
      loginSession(res.token, res.user);
      notify(`Signed in as ${acct.label}`, 'success');
      navigate(acct.redirect);
    } catch (err) {
      notify(err.message || 'Quick login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container page-section" style={{ maxWidth: 960 }}>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="glass-panel" style={{ padding: 28 }}>
          <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'login' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setMode('login')}
            >
              <LogIn size={15} /> Sign In
            </button>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'register' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setMode('register')}
            >
              <UserPlus size={15} /> Customer Register
            </button>
          </div>

          <h1 style={{ fontSize: '1.8rem', marginBottom: 6 }}>
            {mode === 'login' ? 'Portal Sign In' : 'Create Diner Account'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 20 }}>
            Role-based JWT authentication for Admin, Kitchen, Waiter, and Customers.
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
            {mode === 'register' && (
              <>
                <div>
                  <label className="input-label">Full Name</label>
                  <input
                    className="input"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Vikram Sharma"
                  />
                </div>
                <div>
                  <label className="input-label">Phone Number</label>
                  <input
                    className="input"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </>
            )}

            <div>
              <label className="input-label">Email Address</label>
              <input
                type="email"
                className="input"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="admin@embergold.com"
              />
            </div>

            <div>
              <label className="input-label">Password</label>
              <input
                type="password"
                className="input"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Authenticating...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>

        {/* 1-Click Role Access Panel */}
        <div className="glass-panel" style={{ padding: 28 }}>
          <span className="badge badge-gold">Instant Role Switcher</span>
          <h2 style={{ fontSize: '1.5rem', marginTop: 8, marginBottom: 8 }}>Demo Staff &amp; Diner Access</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 18 }}>
            Click any role below to authenticate with real JWT credentials and explore its live dashboard.
          </p>

          <div style={{ display: 'grid', gap: 12 }}>
            {DEMO_ACCOUNTS.map((acct) => {
              const Icon = acct.icon;
              return (
                <button
                  key={acct.role}
                  type="button"
                  className="card-3d"
                  style={{
                    padding: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: 'var(--text-cream)'
                  }}
                  onClick={() => quickLogin(acct)}
                  disabled={loading}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="brand-icon-3d" style={{ width: 38, height: 38 }}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700 }}>{acct.label}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {acct.email} • {acct.pass}
                      </div>
                    </div>
                  </div>
                  <span className="badge badge-orange">Login →</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
