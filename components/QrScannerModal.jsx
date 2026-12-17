import React, { useEffect, useState } from 'react';
import { QrCode, ScanLine, X, Users, MapPin } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useApp } from '../context/AppContext';

export default function QrScannerModal() {
  const { qrModalOpen, setQrModalOpen, identifyTableByToken, activeTable, notify } = useApp();
  const [tables, setTables] = useState([]);
  const [tokenInput, setTokenInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!qrModalOpen) return;
    apiRequest('/tables')
      .then((res) => setTables(res.tables || []))
      .catch(() => {});
  }, [qrModalOpen]);

  if (!qrModalOpen) return null;

  const handleScanToken = async (token) => {
    if (!token.trim()) return;
    setLoading(true);
    try {
      await identifyTableByToken(token.trim());
      setQrModalOpen(false);
    } catch (err) {
      notify(err.message || 'Invalid table QR token', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={() => setQrModalOpen(false)}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 780 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h2 style={{ fontSize: '1.5rem' }}>
              Scan Table <span className="text-gradient">QR Code</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Enter a table QR token or tap any live table QR card below to auto-identify your dining table.
            </p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setQrModalOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleScanToken(tokenInput);
          }}
          style={{ display: 'flex', gap: 10, marginBottom: 22 }}
        >
          <input
            className="input"
            placeholder="Paste QR token e.g. QR-T01-EMBER"
            value={tokenInput}
            onChange={(e) => setTokenInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <ScanLine size={17} />
            {loading ? 'Scanning...' : 'Identify Table'}
          </button>
        </form>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))',
            gap: 14
          }}
        >
          {tables.map((t) => {
            const isSelected = activeTable?.id === t.id;
            return (
              <div
                key={t.id}
                className="card-3d"
                style={{
                  padding: 12,
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--accent-gold)' : undefined,
                  textAlign: 'center'
                }}
                onClick={() => t.qr_token && handleScanToken(t.qr_token)}
              >
                {t.qr_image_data ? (
                  <img
                    src={t.qr_image_data}
                    alt={`QR ${t.table_number}`}
                    style={{
                      width: '100%',
                      maxWidth: 124,
                      borderRadius: 10,
                      margin: '0 auto 8px',
                      display: 'block',
                      border: '2px solid rgba(245,176,65,0.4)'
                    }}
                  />
                ) : (
                  <QrCode size={72} style={{ margin: '12px auto' }} />
                )}
                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--accent-amber)' }}>
                  Table {t.table_number}
                </div>
                <div
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 8,
                    marginTop: 4
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <MapPin size={12} /> {t.zone}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <Users size={12} /> {t.capacity}
                  </span>
                </div>
                <div style={{ marginTop: 8 }}>
                  <span className={`badge ${isSelected ? 'badge-gold' : 'badge-orange'}`}>
                    {isSelected ? 'Active Table' : 'Tap to Scan'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
