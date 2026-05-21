import React, { useEffect, useState } from 'react';
import { Star, Save, Send, ChevronDown, ChevronUp } from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/authStore';

export default function ManagerEvaluation() {
  const { user } = useAuthStore();
  const [cycles, setCycles] = useState([]);
  const [selectedCycle, setSelectedCycle] = useState(null);
  const [evaluations, setEvaluations] = useState([]);
  const [activeEmployee, setActiveEmployee] = useState(null);
  const [evalData, setEvalData] = useState(null);
  const [frameworks, setFrameworks] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [improvementPlan, setImprovementPlan] = useState({ areas: '', actionSteps: '', support: '', timeline: '', status: 'draft' });
  const [privateNotes, setPrivateNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        const [cyclesRes, fwRes] = await Promise.all([
          api.get('/cycles'),
          api.get('/competencies'),
        ]);
        setCycles(cyclesRes.data.data.cycles);
        setFrameworks(fwRes.data.data.frameworks);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    init();
  }, []);

  useEffect(() => {
    if (!selectedCycle) return;
    const fetchTeam = async () => {
      try {
        const res = await api.get(`/reviews/cycles/${selectedCycle}/evaluations`);
        setEvaluations(res.data.data.evaluations);
      } catch (e) { console.error(e); }
    };
    fetchTeam();
  }, [selectedCycle]);

  const openEvaluation = async (emp) => {
    setActiveEmployee(emp);
    try {
      const res = await api.get(`/reviews/cycles/${selectedCycle}/evaluations/${emp._id}`);
      setEvalData(res.data.data);
      if (res.data.data.managerReview) {
        const mr = res.data.data.managerReview;
        if (mr.competencyRatings) {
          setRatings(mr.competencyRatings.map(cr => ({ ...cr, name: '' })));
        }
        if (mr.improvementPlan) setImprovementPlan(mr.improvementPlan);
        if (mr.privateNotes) setPrivateNotes(mr.privateNotes);
      } else if (frameworks.length > 0 && frameworks[0].competencies) {
        setRatings(frameworks[0].competencies.map(c => ({
          competencyId: c._id, name: c.name, rating: 0, comment: ''
        })));
      }
    } catch (e) { console.error(e); }
  };

  const saveEvaluation = async (submit = false) => {
    if (!activeEmployee || !selectedCycle) return;
    try {
      const overallScore = ratings.length > 0 ? ratings.reduce((s, r) => s + r.rating, 0) / ratings.length : 0;
      await api.post(`/reviews/cycles/${selectedCycle}/evaluations/${activeEmployee._id}`, {
        competencyRatings: ratings.map(r => ({ competencyId: r.competencyId, rating: r.rating, comment: r.comment })),
        improvementPlan,
        privateNotes,
        overallScore: Math.round(overallScore * 100) / 100,
        status: submit ? 'submitted' : 'draft',
        submittedAt: submit ? new Date() : undefined,
      });
      if (submit) {
        alert('Evaluation submitted!');
        setActiveEmployee(null);
      }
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
          <h1>Manager Evaluations</h1>
          <p>Evaluate your direct reports</p>
        </div>
        <select className="form-select" style={{ width: 'auto', minWidth: '220px' }}
          value={selectedCycle || ''} onChange={e => setSelectedCycle(e.target.value)}>
          <option value="">Select a cycle...</option>
          {cycles.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </div>

      {!selectedCycle ? (
        <div className="chart-card empty-state"><h3>Select a review cycle</h3></div>
      ) : activeEmployee ? (
        <div>
          <div className="page-header">
            <h2 style={{ fontSize: '1.2rem' }}>Evaluating: {activeEmployee.name}</h2>
            <button className="btn btn-secondary" onClick={() => setActiveEmployee(null)}>← Back to Team</button>
          </div>

          {evalData?.selfReview && (
            <div className="chart-card" style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                onClick={() => setExpanded(expanded === 'self' ? null : 'self')}>
                <h3 style={{ fontSize: '1rem' }}>📝 Self Assessment (Score: {evalData.selfReview.overallScore?.toFixed(1)})</h3>
                {expanded === 'self' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </div>
              {expanded === 'self' && evalData.selfReview.freeText && (
                <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  <p><strong>Accomplishments:</strong> {evalData.selfReview.freeText.accomplishments}</p>
                  <p style={{ marginTop: '0.5rem' }}><strong>Growth Areas:</strong> {evalData.selfReview.freeText.areasForGrowth}</p>
                </div>
              )}
            </div>
          )}

          {evalData?.peerReviews?.length > 0 && (
            <div className="chart-card" style={{ marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>👥 Peer Reviews ({evalData.peerReviews.length} submitted)</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Avg Score: {(evalData.peerReviews.reduce((s, r) => s + (r.overallScore || 0), 0) / evalData.peerReviews.length).toFixed(1)}
              </p>
            </div>
          )}

          <h3 style={{ margin: '1.5rem 0 1rem', fontSize: '1.1rem' }}>Your Evaluation</h3>
          {ratings.map((r, idx) => (
            <div className="chart-card" key={r.competencyId || idx} style={{ marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '0.9rem' }}>{r.name || `Competency ${idx + 1}`}</h4>
                <StarRating value={r.rating} onChange={val => { const u = [...ratings]; u[idx].rating = val; setRatings(u); }} />
              </div>
              <textarea className="form-textarea" rows={2} placeholder="Justification..." value={r.comment || ''}
                onChange={e => { const u = [...ratings]; u[idx].comment = e.target.value; setRatings(u); }} />
            </div>
          ))}

          <div className="chart-card" style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Improvement Plan</h3>
            <div className="form-row">
              <div className="input-group">
                <label className="input-label">Areas to Develop</label>
                <textarea className="form-textarea" rows={2} value={improvementPlan.areas}
                  onChange={e => setImprovementPlan({ ...improvementPlan, areas: e.target.value })} />
              </div>
              <div className="input-group">
                <label className="input-label">Action Steps</label>
                <textarea className="form-textarea" rows={2} value={improvementPlan.actionSteps}
                  onChange={e => setImprovementPlan({ ...improvementPlan, actionSteps: e.target.value })} />
              </div>
            </div>
            <div className="form-row">
              <div className="input-group">
                <label className="input-label">Support Provided</label>
                <textarea className="form-textarea" rows={2} value={improvementPlan.support}
                  onChange={e => setImprovementPlan({ ...improvementPlan, support: e.target.value })} />
              </div>
              <div className="input-group">
                <label className="input-label">Timeline</label>
                <input className="form-input" value={improvementPlan.timeline}
                  onChange={e => setImprovementPlan({ ...improvementPlan, timeline: e.target.value })} placeholder="e.g. 3 months" />
              </div>
            </div>
          </div>

          <div className="chart-card" style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>🔒 Private Notes (not visible to employee)</h3>
            <textarea className="form-textarea" rows={3} value={privateNotes}
              onChange={e => setPrivateNotes(e.target.value)} placeholder="Internal notes..." />
          </div>

          <div className="btn-group">
            <button className="btn btn-secondary" onClick={() => saveEvaluation(false)}><Save size={16} /> Save Draft</button>
            <button className="btn btn-primary" onClick={() => saveEvaluation(true)}><Send size={16} /> Submit Evaluation</button>
          </div>
        </div>
      ) : (
        <div className="chart-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Self Assessment</th>
                <th>Peer Reviews</th>
                <th>Your Evaluation</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {evaluations.length === 0 ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No direct reports found</td></tr>
              ) : evaluations.map(ev => (
                <tr key={ev.employee._id}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{ev.employee.name}</td>
                  <td>{ev.employee.department}</td>
                  <td><span className={`status-badge status-${ev.selfAssessment?.status || 'draft'}`}>{ev.selfAssessment?.status || 'Not started'}</span></td>
                  <td>{ev.peerReviewCount} submitted</td>
                  <td><span className={`status-badge status-${ev.managerEvaluation?.status || 'draft'}`}>{ev.managerEvaluation?.status || 'Not started'}</span></td>
                  <td><button className="btn btn-sm btn-primary" onClick={() => openEvaluation(ev.employee)}>Evaluate</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
