import React, { useEffect, useState } from 'react';
import { Users, Star, Send, CheckCircle } from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/authStore';

export default function PeerReviews() {
  const { user } = useAuthStore();
  const [cycles, setCycles] = useState([]);
  const [selectedCycle, setSelectedCycle] = useState(null);
  const [pending, setPending] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [nominations, setNominations] = useState([]);
  const [activeReview, setActiveReview] = useState(null);
  const [frameworks, setFrameworks] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [freeText, setFreeText] = useState({ accomplishments: '', areasForGrowth: '', supportNeeded: '' });
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('pending');

  useEffect(() => {
    const init = async () => {
      try {
        const [cyclesRes, fwRes] = await Promise.all([
          api.get('/cycles'),
          api.get('/competencies'),
        ]);
        setCycles(cyclesRes.data.data.cycles.filter(c => c.currentPhase !== 'completed'));
        setFrameworks(fwRes.data.data.frameworks);
        try {
          const usersRes = await api.get('/auth/users');
          setAllUsers(usersRes.data.data.users.filter(u => u._id !== user._id));
        } catch (e) { /* non-HR won't have access */ }
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    init();
  }, []);

  useEffect(() => {
    if (!selectedCycle) return;
    const fetchPending = async () => {
      try {
        const res = await api.get(`/reviews/cycles/${selectedCycle}/peer-reviews/pending`);
        setPending(res.data.data.pending || []);
      } catch (e) { console.error(e); }
    };
    fetchPending();
  }, [selectedCycle]);

  const startReview = (reviewee) => {
    setActiveReview(reviewee);
    if (frameworks.length > 0 && frameworks[0].competencies) {
      setRatings(frameworks[0].competencies.map(c => ({
        competencyId: c._id, name: c.name, rating: 0, comment: ''
      })));
    }
    setFreeText({ accomplishments: '', areasForGrowth: '', supportNeeded: '' });
  };

  const submitReview = async () => {
    if (!activeReview || !selectedCycle) return;
    try {
      const overallScore = ratings.reduce((s, r) => s + r.rating, 0) / ratings.length;
      await api.post(`/reviews/cycles/${selectedCycle}/peer-reviews`, {
        revieweeId: activeReview._id,
        competencyRatings: ratings.map(r => ({ competencyId: r.competencyId, rating: r.rating, comment: r.comment })),
        freeText,
        overallScore: Math.round(overallScore * 100) / 100,
      });
      setActiveReview(null);
      setPending(prev => prev.filter(p => p.reviewee._id !== activeReview._id));
    } catch (e) { console.error(e); }
  };

  const submitNominations = async () => {
    if (!selectedCycle || nominations.length < 3) return;
    try {
      await api.post(`/reviews/cycles/${selectedCycle}/nominations`, { nominatedPeerIds: nominations });
      alert('Nominations submitted!');
    } catch (e) { console.error(e); }
  };

  const StarRating = ({ value, onChange }) => (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={20} className={`star ${i <= value ? 'filled' : ''}`}
          fill={i <= value ? '#eab308' : 'none'} onClick={() => onChange(i)} />
      ))}
    </div>
  );

  if (loading) return <div className="loader-center"><div className="loader"></div></div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Peer Reviews</h1>
          <p>Nominate peers and complete peer reviews</p>
        </div>
        <select className="form-select" style={{ width: 'auto', minWidth: '220px' }}
          value={selectedCycle || ''} onChange={e => setSelectedCycle(e.target.value)}>
          <option value="">Select a cycle...</option>
          {cycles.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </div>

      {!selectedCycle ? (
        <div className="chart-card empty-state"><h3>Select a cycle to continue</h3></div>
      ) : activeReview ? (
        <div>
          <div className="page-header">
            <h2 style={{ fontSize: '1.2rem' }}>Reviewing: {activeReview.name}</h2>
            <button className="btn btn-secondary" onClick={() => setActiveReview(null)}>← Back</button>
          </div>
          {ratings.map((r, idx) => (
            <div className="chart-card" key={r.competencyId} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '0.95rem' }}>{r.name}</h3>
                <StarRating value={r.rating} onChange={val => { const u = [...ratings]; u[idx].rating = val; setRatings(u); }} />
              </div>
              <textarea className="form-textarea" rows={2} placeholder="Comments..." value={r.comment}
                onChange={e => { const u = [...ratings]; u[idx].comment = e.target.value; setRatings(u); }} />
            </div>
          ))}
          <div className="chart-card" style={{ marginBottom: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Strengths</label>
              <textarea className="form-textarea" rows={2} value={freeText.accomplishments}
                onChange={e => setFreeText({ ...freeText, accomplishments: e.target.value })} />
            </div>
            <div className="input-group">
              <label className="input-label">Areas for Growth</label>
              <textarea className="form-textarea" rows={2} value={freeText.areasForGrowth}
                onChange={e => setFreeText({ ...freeText, areasForGrowth: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-primary" onClick={submitReview}
            disabled={ratings.some(r => r.rating === 0)}>
            <Send size={16} /> Submit Peer Review
          </button>
        </div>
      ) : (
        <div>
          <div className="tabs">
            <button className={`tab ${tab === 'pending' ? 'active' : ''}`} onClick={() => setTab('pending')}>
              Pending Reviews ({pending.length})
            </button>
            <button className={`tab ${tab === 'nominate' ? 'active' : ''}`} onClick={() => setTab('nominate')}>
              Nominate Peers
            </button>
          </div>

          {tab === 'pending' && (
            <div className="cards-grid">
              {pending.length === 0 ? (
                <div className="chart-card empty-state"><CheckCircle size={40} color="var(--accent-green)" /><h3>No pending reviews!</h3></div>
              ) : pending.map(p => (
                <div className="chart-card" key={p.reviewee._id} style={{ cursor: 'pointer' }} onClick={() => startReview(p.reviewee)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent-blue-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', fontWeight: 600 }}>
                      {p.reviewee.name?.charAt(0)}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem' }}>{p.reviewee.name}</h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{p.reviewee.department} · {p.reviewee.jobLevel}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'nominate' && (
            <div className="chart-card">
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.875rem' }}>
                Select 3–5 peers to review your work this cycle.
              </p>
              {allUsers.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No users available for nomination.</p>
              ) : (
                <>
                  {allUsers.map(u => (
                    <label key={u._id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 0', borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }}>
                      <input type="checkbox" checked={nominations.includes(u._id)}
                        onChange={e => {
                          if (e.target.checked) setNominations([...nominations, u._id]);
                          else setNominations(nominations.filter(id => id !== u._id));
                        }}
                        disabled={nominations.length >= 5 && !nominations.includes(u._id)} />
                      <span>{u.name}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{u.department}</span>
                    </label>
                  ))}
                  <button className="btn btn-primary" style={{ marginTop: '1rem' }}
                    onClick={submitNominations} disabled={nominations.length < 3}>
                    Submit Nominations ({nominations.length}/5)
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
