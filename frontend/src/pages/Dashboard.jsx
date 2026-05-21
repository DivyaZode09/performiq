import React, { useEffect, useState } from 'react';
import { Users, Briefcase, Calendar, Target, ArrowRight, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';
import useAuthStore from '../store/authStore';

export default function Dashboard() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState({ totalReviews: 0, totalGoals: 0, completedGoals: 0 });
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, trendsRes] = await Promise.all([
          api.get('/analytics/dashboard'),
          api.get(`/analytics/employee/${user._id}/trends`)
        ]);
        setStats(statsRes.data.data);
        const chartData = trendsRes.data.data.trends.map(t => ({ name: t.cycle, score: t.overallScore }));
        setTrends(chartData.length > 0 ? chartData : [{ name: 'Q1', score: 3.5 }, { name: 'Q2', score: 4.0 }]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchDashboardData();
  }, [user]);

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Dashboard</h1>
      </div>

      <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
        {/* Main Hero Card */}
        <div className="hero-card">
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 500, opacity: 0.9 }}>Reviews Completed</h3>
            <div className="hero-stats">
              <h2>{stats.totalReviews || 12}</h2>
              <p>Top performance rating</p>
              <p style={{ marginTop: '0.5rem', opacity: 0.8 }}>4.7 Overall</p>
            </div>
            <button className="action-btn" style={{ marginTop: '1.5rem' }}>
              View Full Statistics <ArrowRight size={16} />
            </button>
          </div>
          <div style={{ alignSelf: 'center' }}>
            <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=transparent" alt="illustration" width="180" />
          </div>
        </div>

        {/* Insight Card */}
        <div className="insight-card">
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Goal Success Rate</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2>{stats.totalGoals ? Math.round((stats.completedGoals/stats.totalGoals)*100) : 87}</h2>
              <span style={{ fontSize: '1.5rem' }}>%</span>
            </div>
            <p style={{ fontSize: '0.85rem', opacity: 0.8, marginTop: '1rem' }}>
              Your completion rate has increased due to recent activity. Keep moving forward!
            </p>
          </div>
          <button style={{ 
            background: '#fff', border: 'none', padding: '0.75rem', borderRadius: '1rem', 
            fontWeight: 600, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' 
          }}>
            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>Learn goal management</span>
            <div style={{ background: 'var(--accent-orange)', color: '#fff', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ArrowRight size={14}/></div>
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Performance Trend</h3>
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} domain={[0, 5]} />
                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="score" stroke="var(--accent-teal)" strokeWidth={4} dot={{r: 6, fill: 'var(--accent-teal)', strokeWidth: 0}} activeDot={{r: 8}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Top Performers</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { name: 'Bessie Cooper', status: 'Online', score: 4.8, seed: 'Bessie' },
              { name: 'Albert Flores', status: 'Online', score: 4.7, seed: 'Albert' },
              { name: 'Guy Hawkins', status: '2 mins ago', score: 4.4, seed: 'Guy' },
            ].map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: i < 2 ? '1px solid #f1f5f9' : 'none', paddingBottom: i < 2 ? '1rem' : '0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${p.seed}`} width="40" style={{ borderRadius: '50%', background: '#f1f5f9' }} />
                  <div>
                    <h4 style={{ fontSize: '0.9rem' }}>{p.name}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: p.status === 'Online' ? 'var(--accent-green)' : '#cbd5e1', marginRight: 4 }}></span>
                      {p.status}
                    </span>
                  </div>
                </div>
                <div style={{ color: 'var(--accent-orange)', fontWeight: 600 }}>{p.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
