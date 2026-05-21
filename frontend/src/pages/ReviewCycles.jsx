import React, { useEffect, useState } from 'react';
import { FileText, Plus, Calendar, Users, X } from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/authStore';

export default function ReviewCycles() {
  const { user } = useAuthStore();
  const [cycles, setCycles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'quarterly', scope: 'all', department: '' });

  const fetchCycles = async () => {
    try {
      const res = await api.get('/cycles');
      setCycles(res.data.data.cycles);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCycles(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const now = new Date();
      const payload = {
        ...form,
        currentPhase: 'self_assessment',
        phases: {
          selfAssessment: { open: now, close: new Date(now.getTime() + 14 * 86400000) },
          peerReview: { open: new Date(now.getTime() + 15 * 86400000), close: new Date(now.getTime() + 28 * 86400000) },
          managerEval: { open: new Date(now.getTime() + 29 * 86400000), close: new Date(now.getTime() + 42 * 86400000) },
          calibration: { open: new Date(now.getTime() + 43 * 86400000), close: new Date(now.getTime() + 56 * 86400000) },
          resultsPublished: { open: new Date(now.getTime() + 57 * 86400000) },
        },
      };
      await api.post('/cycles', payload);
      setShowModal(false);
      setForm({ name: '', type: 'quarterly', scope: 'all', department: '' });
      fetchCycles();
    } catch (e) { console.error(e); }
  };

  const phaseLabel = (p) => {
    const map = { not_started: 'Not Started', self_assessment: 'Self Assessment', peer_review: 'Peer Review', manager_eval: 'Manager Eval', calibration: 'Calibration', completed: 'Completed' };
    return map[p] || p;
  };

  if (loading) return <div className="loader-center"><div className="loader"></div></div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Review Cycles</h1>
          <p>Manage performance review cycles</p>
        </div>
        {user?.role === 'hr' && (
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={16} /> New Cycle
          </button>
        )}
      </div>

      <div className="chart-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Cycle Name</th>
              <th>Type</th>
              <th>Scope</th>
              <th>Current Phase</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {cycles.length === 0 ? (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No cycles yet</td></tr>
            ) : cycles.map(c => (
              <tr key={c._id}>
                <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{c.name}</td>
                <td style={{ textTransform: 'capitalize' }}>{c.type}</td>
                <td style={{ textTransform: 'capitalize' }}>{c.scope}{c.department ? ` (${c.department})` : ''}</td>
                <td><span className={`status-badge status-${c.currentPhase}`}>{phaseLabel(c.currentPhase)}</span></td>
                <td>{new Date(c.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create Review Cycle</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="input-group">
                <label className="input-label">Cycle Name</label>
                <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Q2 2026 Review" required />
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label className="input-label">Type</label>
                  <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    <option value="quarterly">Quarterly</option>
                    <option value="semi-annual">Semi-Annual</option>
                    <option value="annual">Annual</option>
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Scope</label>
                  <select className="form-select" value={form.scope} onChange={e => setForm({ ...form, scope: e.target.value })}>
                    <option value="all">All Employees</option>
                    <option value="department">Department</option>
                  </select>
                </div>
              </div>
              {form.scope === 'department' && (
                <div className="input-group">
                  <label className="input-label">Department</label>
                  <input className="form-input" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} placeholder="Engineering" />
                </div>
              )}
              <div className="btn-group" style={{ marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary">Create Cycle</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
