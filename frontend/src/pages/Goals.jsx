import React, { useEffect, useState } from 'react';
import { Target, Plus, X, MessageSquare } from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/authStore';

export default function Goals() {
  const { user } = useAuthStore();
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showCheckin, setShowCheckin] = useState(null);
  const [checkinNote, setCheckinNote] = useState('');
  const [checkinProgress, setCheckinProgress] = useState(0);
  const [tab, setTab] = useState('my');
  const [teamGoals, setTeamGoals] = useState([]);
  const [companyOKRs, setCompanyOKRs] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', category: 'personal_dev', dueDate: '', status: 'not_started' });

  const fetchGoals = async () => {
    try {
      const res = await api.get('/goals');
      setGoals(res.data.data.goals);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchGoals(); }, []);

  useEffect(() => {
    if (tab === 'team' && (user?.role === 'manager' || user?.role === 'hr')) {
      api.get('/goals/team').then(r => setTeamGoals(r.data.data.goals)).catch(() => {});
    }
    if (tab === 'company') {
      api.get('/goals/company').then(r => setCompanyOKRs(r.data.data.goals)).catch(() => {});
    }
  }, [tab]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/goals', form);
      setShowModal(false);
      setForm({ title: '', description: '', category: 'personal_dev', dueDate: '', status: 'not_started' });
      fetchGoals();
    } catch (e) { console.error(e); }
  };

  const handleCheckin = async () => {
    if (!showCheckin) return;
    try {
      await api.post(`/goals/${showCheckin}/checkins`, { note: checkinNote, progress: checkinProgress });
      setShowCheckin(null);
      setCheckinNote('');
      setCheckinProgress(0);
      fetchGoals();
    } catch (e) { console.error(e); }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/goals/${id}`, { status });
      fetchGoals();
    } catch (e) { console.error(e); }
  };

  const deleteGoal = async (id) => {
    try {
      await api.delete(`/goals/${id}`);
      fetchGoals();
    } catch (e) { console.error(e); }
  };

  const statusColor = (s) => {
    const map = { not_started: '#64748b', in_progress: '#3b82f6', at_risk: '#ef4444', completed: '#22c55e', dropped: '#64748b' };
    return map[s] || '#64748b';
  };

  const categoryLabel = (c) => {
    const map = { personal_dev: '🎯 Personal', team: '👥 Team', company_okr: '🏢 Company OKR' };
    return map[c] || c;
  };

  const renderGoalCard = (goal, showOwner = false) => (
    <div className="chart-card" key={goal._id} style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{goal.title}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            {categoryLabel(goal.category)}
            {showOwner && goal.ownerId?.name && ` • ${goal.ownerId.name}`}
            {goal.dueDate && ` • Due: ${new Date(goal.dueDate).toLocaleDateString()}`}
          </p>
        </div>
        <span className={`status-badge status-${goal.status}`}>{goal.status?.replace('_', ' ')}</span>
      </div>
      {goal.description && <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>{goal.description}</p>}
      <div style={{ marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
          <span>Progress</span>
          <span style={{ color: 'var(--accent-blue)' }}>{goal.progress}%</span>
        </div>
        <div className="progress-bar-wrapper">
          <div className="progress-bar-fill" style={{ width: `${goal.progress}%` }}></div>
        </div>
      </div>
      {!showOwner && (
        <div className="btn-group" style={{ marginTop: '0.75rem' }}>
          <button className="btn btn-sm btn-secondary" onClick={() => { setShowCheckin(goal._id); setCheckinProgress(goal.progress); }}>
            <MessageSquare size={14} /> Check-in
          </button>
          {goal.status !== 'completed' && (
            <button className="btn btn-sm btn-success" onClick={() => updateStatus(goal._id, 'completed')}>Complete</button>
          )}
          <button className="btn btn-sm btn-danger" onClick={() => deleteGoal(goal._id)}>Archive</button>
        </div>
      )}
    </div>
  );

  if (loading) return <div className="loader-center"><div className="loader"></div></div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Goals & OKRs</h1>
          <p>Track your goals and objectives</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> New Goal</button>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'my' ? 'active' : ''}`} onClick={() => setTab('my')}>My Goals ({goals.length})</button>
        {(user?.role === 'manager' || user?.role === 'hr') && (
          <button className={`tab ${tab === 'team' ? 'active' : ''}`} onClick={() => setTab('team')}>Team Goals</button>
        )}
        <button className={`tab ${tab === 'company' ? 'active' : ''}`} onClick={() => setTab('company')}>Company OKRs</button>
      </div>

      {tab === 'my' && (goals.length === 0 ? (
        <div className="chart-card empty-state"><Target size={40} /><h3>No goals yet</h3><p>Create your first goal!</p></div>
      ) : goals.map(g => renderGoalCard(g)))}

      {tab === 'team' && teamGoals.map(g => renderGoalCard(g, true))}
      {tab === 'company' && companyOKRs.map(g => renderGoalCard(g, true))}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create Goal</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="input-group">
                <label className="input-label">Title</label>
                <input className="form-input" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div className="input-group">
                <label className="input-label">Description</label>
                <textarea className="form-textarea" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} />
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label className="input-label">Category</label>
                  <select className="form-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    <option value="personal_dev">Personal Development</option>
                    <option value="team">Team Goal</option>
                    <option value="company_okr">Company OKR</option>
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Due Date</label>
                  <input className="form-input" type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
                </div>
              </div>
              <div className="btn-group" style={{ marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary">Create Goal</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showCheckin && (
        <div className="modal-overlay" onClick={() => setShowCheckin(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Goal Check-in</h2>
              <button className="modal-close" onClick={() => setShowCheckin(null)}><X size={20} /></button>
            </div>
            <div className="input-group">
              <label className="input-label">Progress ({checkinProgress}%)</label>
              <input type="range" min="0" max="100" value={checkinProgress} onChange={e => setCheckinProgress(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
            <div className="input-group">
              <label className="input-label">Notes</label>
              <textarea className="form-textarea" rows={3} value={checkinNote} onChange={e => setCheckinNote(e.target.value)} placeholder="What progress have you made?" />
            </div>
            <button className="btn btn-primary" onClick={handleCheckin}>Submit Check-in</button>
          </div>
        </div>
      )}
    </div>
  );
}
