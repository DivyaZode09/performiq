import React, { useEffect, useState } from 'react';
import { Star, Save, Send, CheckCircle } from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/authStore';

export default function SelfAssessment() {
  const { user } = useAuthStore();
  const [cycles, setCycles] = useState([]);
  const [selectedCycle, setSelectedCycle] = useState(null);
  const [frameworks, setFrameworks] = useState([]);
  const [review, setReview] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [freeText, setFreeText] = useState({ accomplishments: '', areasForGrowth: '', supportNeeded: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const [cyclesRes, fwRes] = await Promise.all([
          api.get('/cycles'),
          api.get('/competencies'),
        ]);
        setCycles(cyclesRes.data.data.cycles.filter(c => c.currentPhase !== 'completed'));
        const fws = fwRes.data.data.frameworks;
        setFrameworks(fws);
        if (fws.length > 0 && fws[0].competencies) {
          setRatings(fws[0].competencies.map(c => ({ competencyId: c._id, name: c.name, description: c.description, weight: c.weight, rating: 0, comment: '' })));
        }
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    init();
  }, []);

  useEffect(() => {
    if (!selectedCycle) return;
    const fetchExisting = async () => {
      try {
        const res = await api.get(`/reviews/cycles/${selectedCycle}/self-assessment`);
        const existing = res.data.data.review;
        if (existing) {
          setReview(existing);
          setSubmitted(existing.status === 'submitted');
          if (existing.freeText) setFreeText(existing.freeText);
          if (existing.competencyRatings && existing.competencyRatings.length > 0) {
            setRatings(prev => prev.map(r => {
              const found = existing.competencyRatings.find(cr => cr.competencyId === r.competencyId);
              return found ? { ...r, rating: found.rating, comment: found.comment || '' } : r;
            }));
          }
        } else {
          setReview(null);
          setSubmitted(false);
        }
      } catch (e) { console.error(e); }
    };
    fetchExisting();
  }, [selectedCycle]);

  const handleSave = async () => {
    if (!selectedCycle) return;
    setSaving(true);
    try {
      const overallScore = ratings.reduce((sum, r) => sum + (r.rating * r.weight / 100), 0);
      await api.post(`/reviews/cycles/${selectedCycle}/self-assessment`, {
        competencyRatings: ratings.map(r => ({ competencyId: r.competencyId, rating: r.rating, comment: r.comment })),
        freeText,
        overallScore: Math.round(overallScore * 100) / 100,
      });
    } catch (e) { console.error(e); }
    finally { setSaving(false); }
  };

  const handleSubmit = async () => {
    if (!selectedCycle) return;
    await handleSave();
    try {
      await api.patch(`/reviews/cycles/${selectedCycle}/self-assessment/submit`);
      setSubmitted(true);
    } catch (e) { console.error(e); }
  };

  const StarRating = ({ value, onChange, disabled }) => (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={22} className={`star ${i <= value ? 'filled' : ''}`}
          fill={i <= value ? '#eab308' : 'none'}
          onClick={() => !disabled && onChange(i)} />
      ))}
    </div>
  );

  const completionPercent = ratings.length > 0 ? Math.round((ratings.filter(r => r.rating > 0).length / ratings.length) * 100) : 0;

  if (loading) return <div className="loader-center"><div className="loader"></div></div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Self Assessment</h1>
          <p>Rate yourself across competencies</p>
        </div>
        <select className="form-select" style={{ width: 'auto', minWidth: '220px' }}
          value={selectedCycle || ''} onChange={e => setSelectedCycle(e.target.value)}>
          <option value="">Select a cycle...</option>
          {cycles.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </div>

      {!selectedCycle ? (
        <div className="chart-card empty-state"><h3>Select a review cycle to begin</h3><p>Choose from the dropdown above</p></div>
      ) : submitted ? (
        <div className="chart-card" style={{ textAlign: 'center', padding: '3rem' }}>
          <CheckCircle size={48} color="var(--accent-green)" style={{ marginBottom: '1rem' }} />
          <h2 style={{ marginBottom: '0.5rem' }}>Assessment Submitted!</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Your self-assessment has been submitted successfully.</p>
        </div>
      ) : (
        <>
          <div className="chart-card" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Progress</span>
              <span style={{ fontSize: '0.875rem', color: 'var(--accent-blue)' }}>{completionPercent}%</span>
            </div>
            <div className="progress-bar-wrapper">
              <div className="progress-bar-fill" style={{ width: `${completionPercent}%` }}></div>
            </div>
          </div>

          {ratings.map((r, idx) => (
            <div className="chart-card" key={r.competencyId} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{r.name}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{r.description} · Weight: {r.weight}%</p>
                </div>
                <StarRating value={r.rating} onChange={(val) => {
                  const updated = [...ratings];
                  updated[idx].rating = val;
                  setRatings(updated);
                }} />
              </div>
              <textarea className="form-textarea" placeholder="Add a comment (optional)..." value={r.comment}
                onChange={e => { const updated = [...ratings]; updated[idx].comment = e.target.value; setRatings(updated); }}
                rows={2} />
            </div>
          ))}

          <div className="chart-card" style={{ marginBottom: '1rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Reflection Questions</h3>
            <div className="input-group">
              <label className="input-label">Key Accomplishments</label>
              <textarea className="form-textarea" value={freeText.accomplishments}
                onChange={e => setFreeText({ ...freeText, accomplishments: e.target.value })}
                placeholder="What were your biggest achievements this cycle?" rows={3} />
            </div>
            <div className="input-group">
              <label className="input-label">Areas for Growth</label>
              <textarea className="form-textarea" value={freeText.areasForGrowth}
                onChange={e => setFreeText({ ...freeText, areasForGrowth: e.target.value })}
                placeholder="Where would you like to improve?" rows={3} />
            </div>
            <div className="input-group">
              <label className="input-label">Support Needed</label>
              <textarea className="form-textarea" value={freeText.supportNeeded}
                onChange={e => setFreeText({ ...freeText, supportNeeded: e.target.value })}
                placeholder="What support do you need from your team or manager?" rows={3} />
            </div>
          </div>

          <div className="btn-group">
            <button className="btn btn-secondary" onClick={handleSave} disabled={saving}>
              <Save size={16} /> {saving ? 'Saving...' : 'Save Draft'}
            </button>
            <button className="btn btn-primary" onClick={handleSubmit}
              disabled={completionPercent < 100}>
              <Send size={16} /> Submit Assessment
            </button>
          </div>
        </>
      )}
    </div>
  );
}
