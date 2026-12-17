const API_BASE = import.meta.env.VITE_API_URL || '/api';

export function getAuthToken() {
  return localStorage.getItem('ember_token');
}

export async function apiRequest(path, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.message || `Request failed (${response.status})`);
    err.status = response.status;
    err.data = data;
    throw err;
  }
  return data;
}

export function subscribeOrderStream(onEvent) {
  const es = new EventSource(`${API_BASE}/orders/stream`);
  const events = ['order_created', 'order_updated', 'payment_updated', 'table_updated'];
  events.forEach((evt) => {
    es.addEventListener(evt, (e) => {
      try {
        onEvent(evt, JSON.parse(e.data));
      } catch (_) {}
    });
  });
  return () => es.close();
}

export function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}
