import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import QrScannerModal from './components/QrScannerModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import ReceiptModal from './components/ReceiptModal';
import MenuPage from './pages/MenuPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import ReviewsPage from './pages/ReviewsPage';
import LoginPage from './pages/LoginPage';
import KitchenDashboard from './pages/KitchenDashboard';
import WaiterDashboard from './pages/WaiterDashboard';
import AdminDashboard from './pages/AdminDashboard';

function AppShell() {
  const { toasts } = useApp();
  const navigate = useNavigate();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutNotes, setCheckoutNotes] = useState('');
  const [latestReceipt, setLatestReceipt] = useState(null);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/table/:token" element={<MenuPage />} />
          <Route path="/orders" element={<OrderTrackingPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/kitchen" element={<KitchenDashboard />} />
          <Route path="/waiter" element={<WaiterDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>

      <footer
        className="no-print"
        style={{
          borderTop: '1px solid var(--border-gold)',
          padding: '22px 20px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.86rem',
          background: 'rgba(9, 7, 6, 0.9)'
        }}
      >
        <strong style={{ color: 'var(--accent-amber)' }}>Ember &amp; Gold</strong> • Smart QR-Based Restaurant Ordering
        &amp; Management System • React, Three.js, Node.js/Express &amp; MySQL
      </footer>

      <QrScannerModal />
      <CartDrawer
        onProceedCheckout={(notes) => {
          setCheckoutNotes(notes || '');
          setCheckoutOpen(true);
        }}
      />
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        initialNotes={checkoutNotes}
        onOrderPlaced={(order, receipt) => {
          setLatestReceipt(receipt);
          navigate('/orders');
        }}
      />
      <ReceiptModal receipt={latestReceipt} onClose={() => setLatestReceipt(null)} />

      {/* Toast Stack */}
      <div className="toast-stack no-print">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="toast-item"
            style={{
              borderColor:
                t.type === 'error' ? '#e74c3c' : t.type === 'success' ? '#2ecc71' : 'var(--accent-gold)'
            }}
          >
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </BrowserRouter>
  );
}
