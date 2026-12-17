import React, { useEffect, useState } from 'react';
import { Star, Send, MessageSquareQuote } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useApp } from '../context/AppContext';

export default function ReviewsPage() {
  const { user, notify } = useApp();
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ total_reviews: 0, avg_rating: 0, avg_food_rating: 0, avg_service_rating: 0 });
  const [form, setForm] = useState({
    customer_name: user?.name || '',
    rating: 5,
    food_rating: 5,
    service_rating: 5,
    comment: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const loadReviews = async () => {
    try {
      const res = await apiRequest('/reviews');
      setReviews(res.reviews || []);
      setStats(res.stats || {});
    } catch (err) {
      notify(err.message || 'Failed to load reviews', 'error');
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiRequest('/reviews', {
        method: 'POST',
        body: JSON.stringify(form)
      });
      notify('Thank you for reviewing Ember & Gold!', 'success');
      setForm((prev) => ({ ...prev, comment: '', rating: 5, food_rating: 5, service_rating: 5 }));
      loadReviews();
    } catch (err) {
      notify(err.message || 'Failed to submit review', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container page-section">
      <div style={{ marginBottom: 24 }}>
        <span className="badge badge-gold">Guest Voices</span>
        <h1 style={{ fontSize: '2.1rem', marginTop: 6 }}>
          Restaurant <span className="text-gradient">Reviews &amp; Ratings</span>
        </h1>
      </div>

      <div className="grid-stats" style={{ marginBottom: 28 }}>
        {[
          { label: 'Overall Rating', value: `${stats.avg_rating || 0} ★` },
          { label: 'Food & Taste', value: `${stats.avg_food_rating || 0} ★` },
          { label: 'QR & Service Speed', value: `${stats.avg_service_rating || 0} ★` },
          { label: 'Total Verified Reviews', value: stats.total_reviews || 0 }
        ].map((card) => (
          <div key={card.label} className="card-3d" style={{ padding: 20 }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>{card.label}</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent-amber)', marginTop: 4 }}>
              {card.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Review Form */}
        <form className="glass-panel" style={{ padding: 24, display: 'grid', gap: 14 }} onSubmit={handleSubmit}>
          <h2 style={{ fontSize: '1.4rem' }}>Share Your Dining Experience</h2>
          <div>
            <label className="input-label">Your Name</label>
            <input
              className="input"
              required
              placeholder="e.g. Ananya Sharma"
              value={form.customer_name}
              onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
            />
          </div>

          <div className="grid-3">
            {[
              { key: 'rating', label: 'Overall' },
              { key: 'food_rating', label: 'Food' },
              { key: 'service_rating', label: 'Service' }
            ].map(({ key, label }) => (
              <div key={key}>
                <label className="input-label">{label} Rating</label>
                <select
                  className="select"
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: Number(e.target.value) })}
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} ★
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div>
            <label className="input-label">Review Comment</label>
            <textarea
              className="textarea"
              rows={4}
              required
              placeholder="Tell us about the dishes, QR ordering flow, and ambience..."
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <Send size={16} />
            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>

        {/* Reviews Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {reviews.map((rev) => (
            <article key={rev.id} className="card-3d" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <MessageSquareQuote size={18} color="#f5b041" />
                  <strong>{rev.customer_name}</strong>
                </div>
                <span className="badge badge-gold">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} size={12} fill="#ffd166" />
                  ))}
                </span>
              </div>
              <p style={{ color: 'var(--text-cream)', fontSize: '0.94rem' }}>{rev.comment}</p>
              <div style={{ marginTop: 10, fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Food: {rev.food_rating}★ • Service: {rev.service_rating}★ •{' '}
                {new Date(rev.created_at).toLocaleDateString()}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
