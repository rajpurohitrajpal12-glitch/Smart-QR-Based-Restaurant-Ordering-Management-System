import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { apiRequest } from '../services/api';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  TOKEN: 'ember_token',
  USER: 'ember_user',
  TABLE: 'ember_active_table',
  CART: 'ember_cart',
  ORDERS: 'ember_tracked_orders'
};

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeTable, setActiveTable] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TABLE);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [trackedOrderNumbers, setTrackedOrderNumbers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : ['ORD-1004', 'ORD-1001'];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  // Verify token on mount
  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (!token) return;
    apiRequest('/auth/me')
      .then((res) => {
        setUser(res.user);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(res.user));
      })
      .catch(() => {
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
        setUser(null);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (activeTable) {
      localStorage.setItem(STORAGE_KEYS.TABLE, JSON.stringify(activeTable));
    } else {
      localStorage.removeItem(STORAGE_KEYS.TABLE);
    }
  }, [activeTable]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(trackedOrderNumbers));
  }, [trackedOrderNumbers]);

  const loginSession = (token, userObj) => {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userObj));
    setUser(userObj);
  };

  const logoutSession = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    setUser(null);
    notify('Signed out successfully');
  };

  const identifyTableByToken = async (qrToken) => {
    const res = await apiRequest(`/tables/qr/${encodeURIComponent(qrToken)}`);
    setActiveTable(res.table);
    notify(`Table ${res.table.table_number} (${res.table.zone}) identified via QR!`, 'success');
    return res;
  };

  const addToCart = (foodItem, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === foodItem.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + qty };
        return updated;
      }
      return [...prev, { ...foodItem, quantity: qty }];
    });
    notify(`Added ${foodItem.name} to cart`, 'success');
  };

  const updateCartQty = (foodId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === foodId ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (foodId) => {
    setCart((prev) => prev.filter((i) => i.id !== foodId));
  };

  const clearCart = () => setCart([]);

  const rememberOrderNumber = (orderNumber) => {
    setTrackedOrderNumbers((prev) => {
      if (prev.includes(orderNumber)) return prev;
      return [orderNumber, ...prev].slice(0, 20);
    });
  };

  const cartSubtotal = cart.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0);
  const cartTax = Number((cartSubtotal * 0.05).toFixed(2));
  const cartTotal = Number((cartSubtotal + cartTax).toFixed(2));
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        user,
        loginSession,
        logoutSession,
        activeTable,
        setActiveTable,
        identifyTableByToken,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        cartSubtotal,
        cartTax,
        cartTotal,
        cartCount,
        cartOpen,
        setCartOpen,
        qrModalOpen,
        setQrModalOpen,
        trackedOrderNumbers,
        rememberOrderNumber,
        notify,
        toasts
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
