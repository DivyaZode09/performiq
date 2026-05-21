import React, { useEffect, useState } from 'react';
import { Shield, Plus, X, Trash2, Edit } from 'lucide-react';
import api from '../services/api';

export default function HRConfig() {
  const [frameworks, setFrameworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: '', competencies: [{ name: '', description: '', weight: 20, applicableRoles: ['employee', 'manager'] }] });

  const fetchFrameworks = async () => {
    try {
      const res = await api.get('/competencies');
      setFrameworks(res.data.data.frameworks);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchFrameworks(); }, []);

  const addCompetency = () => {
    setForm({ ...form, competencies: [...form.competencies, { name: '', description: '', weight: 0, applicableRoles: ['employee', 'manager'] }] });
  };

  const removeCompetency = (idx) => {
    setForm({ ...form, competencies: form.competencies.filter((_, i) => i !== idx) });
  };

  const updateCompetency = (idx, field, value) => {
    const updated = [...form.competencies];
    updated[idx][field] = value;
    setForm({ ...form, competencies: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.patch(`/competencies/${editId}`, form);
      } else {
        await api.post('/competencies', form);
      }
      setShowModal(false);
      setEditId(null);
      setForm({ name: '', competencies: [{ name: '', description: '', weight: 20, applicableRoles: ['employee', 'manager'] }] });
      fetchFrameworks();
    } catch (e) { console.error(e); }
  };

  const handleEdit = (fw) => {
    setEditId(fw._id);
    setForm({ name: fw.name, competencies: fw.competencies.map(c => ({ name: c.name, description: c.description || '', weight: c.weight, applicableRoles: c.applicableRoles || [] })) });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this framework?')) return;
    try {
      await api.delete(`/competencies/${id}`);
      fetchFrameworks();
    } catch (e) { console.error(e); }
  };

  const totalWeight = form.competencies.reduce((s, c) => s + Number(c.weight || 0), 0);

  if (loading) return <div className="loader-center"><div className="loader"></div></div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>HR Configuration</h1>
          <p>Manage competency frameworks and platform settings</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditId(null); setForm({ name: '', competencies: [{ name: '', description: '', weight: 20, applicableRoles: ['employee', 'manager'] }] }); setShowModal(true); }}>
          <Plus size={16} /> New Framework
        </button>
      </div>

      {frameworks.length === 0 ? (
        <div className="chart-card empty-state">
          <Shield size={40} />
          <h3>No Competency Frameworks</h3>
          <p>Create your first framework to get started</p>
        </div>
      ) : frameworks.map(fw => (
        <div className="chart-card" key={fw._id} style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem' }}>{fw.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                {fw.competencies.length} competencies · Created by {fw.createdBy?.name || 'HR'}
              </p>
            </div>
            <div className="btn-group">
              <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(fw)}><Edit size={14} /> Edit</button>
              <button className="btn btn-sm btn-danger" onClick={() => handleDelete(fw._id)}><Trash2 size={14} /></button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Competency</th>
                <th>Description</th>
                <th>Weight</th>
                <th>Applicable Roles</th>
              </tr>
            </thead>
            <tbody>
              {fw.competencies.map((c, i) => (
                <tr key={i}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{c.name}</td>
                  <td>{c.description}</td>
                  <td><span style={{ color: 'var(--accent-blue)' }}>{c.weight}%</span></td>
                  <td>{(c.applicableRoles || []).join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '700px' }}>
            <div className="modal-header">
              <h2>{editId ? 'Edit' : 'Create'} Competency Framework</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="input-label">Framework Name</label>
                <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="e.g. Engineering Framework 2026" />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1.25rem 0 0.75rem' }}>
                <h3 style={{ fontSize: '1rem' }}>Competencies</h3>
                <span style={{ fontSize: '0.8rem', color: totalWeight === 100 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                  Total Weight: {totalWeight}% {totalWeight === 100 ? '✓' : '(must be 100%)'}
                </span>
              </div>

              {form.competencies.map((c, idx) => (
                <div key={idx} style={{ background: 'var(--bg-card)', borderRadius: '0.5rem', padding: '1rem', marginBottom: '0.75rem', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Competency {idx + 1}</span>
                    {form.competencies.length > 1 && (
                      <button type="button" className="btn btn-sm btn-danger" onClick={() => removeCompetency(idx)}><Trash2 size={12} /></button>
                    )}
                  </div>
                  <div className="form-row">
                    <div className="input-group">
                      <label className="input-label">Name</label>
                      <input className="form-input" value={c.name} onChange={e => updateCompetency(idx, 'name', e.target.value)} required />
                    </div>
                    <div className="input-group">
                      <label className="input-label">Weight (%)</label>
                      <input className="form-input" type="number" min="0" max="100" value={c.weight} onChange={e => updateCompetency(idx, 'weight', Number(e.target.value))} />
                    </div>
                  </div>
                  <div className="input-group">
                    <label className="input-label">Description</label>
                    <input className="form-input" value={c.description} onChange={e => updateCompetency(idx, 'description', e.target.value)} />
                  </div>
                </div>
              ))}

              <button type="button" className="btn btn-secondary" onClick={addCompetency} style={{ marginBottom: '1rem' }}>
                <Plus size={14} /> Add Competency
              </button>

              <div className="btn-group">
                <button type="submit" className="btn btn-primary" disabled={totalWeight !== 100}>
                  {editId ? 'Update' : 'Create'} Framework
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
