import React, { useEffect, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import api from '../services/api';
import useAuthStore from '../store/authStore';

const COLORS = ['#3b82f6', '#8b5cf6', '#14b8a6', '#eab308', '#ef4444'];

export default function Analytics() {
  const { user } = useAuthStore();
  const [trends, setTrends] = useState([]);
  const [distribution, setDistribution] = useState([]);
  const [goalStats, setGoalStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cycles, setCycles] = useState([]);
  const [selectedCycle, setSelectedCycle] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        const [trendsRes, goalRes, cyclesRes] = await Promise.all([
          api.get(`/analytics/employee/${user._id}/trends`),
          api.get('/analytics/goals/completion'),
          api.get('/cycles'),
        ]);

        const trendData = trendsRes.data.data.trends;
        if (trendData.length > 0) {
          setTrends(trendData.map(t => ({ name: t.cycle, self: t.selfScore, manager: t.managerScore, overall: t.overallScore })));
        } else {
          setTrends([
            { name: 'Q1 2025', self: 3.2, manager: 3.5, overall: 3.4 },
            { name: 'Q2 2025', self: 3.8, manager: 3.7, overall: 3.8 },
            { name: 'Q3 2025', self: 4.0, manager: 4.2, overall: 4.1 },
            { name: 'Q1 2026', self: 4.3, manager: 4.1, overall: 4.2 },
          ]);
        }

        setGoalStats(goalRes.data.data);
        setCycles(cyclesRes.data.data.cycles);
        if (cyclesRes.data.data.cycles.length > 0) {
          setSelectedCycle(cyclesRes.data.data.cycles[0]._id);
        }
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    init();
  }, []);

  useEffect(() => {
    if (!selectedCycle) return;
    const fetchDist = async () => {
      try {
        const res = await api.get(`/analytics/cycles/${selectedCycle}/distribution`);
        const d = res.data.data.distribution;
        setDistribution(Object.entries(d).map(([k, v]) => ({ rating: `${k} Star`, count: v })));
      } catch (e) { console.error(e); }
    };
    fetchDist();
  }, [selectedCycle]);

  if (loading) return <div className="loader-center"><div className="loader"></div></div>;

  const goalPieData = goalStats ? [
    { name: 'Completed', value: goalStats.completed },
    { name: 'In Progress', value: goalStats.inProgress },
    { name: 'At Risk', value: goalStats.atRisk },
    { name: 'Not Started', value: Math.max(0, goalStats.total - goalStats.completed - goalStats.inProgress - goalStats.atRisk) },
  ].filter(d => d.value > 0) : [];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Analytics</h1>
          <p>Performance insights and trend charts</p>
        </div>
      </div>

      <div className="charts-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">
              <h3>Performance Trend</h3>
              <p>Score across review cycles</p>
            </div>
          </div>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2e3345" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} domain={[0, 5]} />
                <Tooltip contentStyle={{ backgroundColor: '#202431', border: '1px solid #2e3345', color: '#fff', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" name="Self Score" dataKey="self" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" name="Manager Score" dataKey="manager" stroke="#8b5cf6" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" name="Overall" dataKey="overall" stroke="#14b8a6" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">
              <h3>Goal Completion</h3>
              <p>{goalStats?.rate || 0}% completion rate</p>
            </div>
          </div>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={goalPieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value" stroke="none">
                  {goalPieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#202431', border: '1px solid #2e3345', color: '#fff', borderRadius: '8px' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-header">
          <div className="chart-title">
            <h3>Rating Distribution</h3>
            <p>Manager ratings spread for selected cycle</p>
          </div>
          <select className="form-select" style={{ width: 'auto', minWidth: '200px' }}
            value={selectedCycle || ''} onChange={e => setSelectedCycle(e.target.value)}>
            {cycles.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </div>
        <div style={{ height: '250px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={distribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2e3345" vertical={false} />
              <XAxis dataKey="rating" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: '#202431', border: '1px solid #2e3345', color: '#fff', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
