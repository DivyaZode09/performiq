import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

export default function Login() {
  const [email, setEmail] = useState('hr@performiq.com');
  const [password, setPassword] = useState('password123');
  const { login, loading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) navigate('/');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-app)' }}>
      {/* Left Side - Branding */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem', color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '500px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div className="logo-icon" style={{ width: '48px', height: '48px' }}></div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>PerformIQ</h1>
          </div>
          <h2 style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Elevate your <br/>
            <span style={{ color: 'var(--accent-peach)' }}>team's potential.</span>
          </h2>
          <p style={{ fontSize: '1.1rem', opacity: 0.8, lineHeight: 1.6 }}>
            The all-in-one platform for 360° reviews, goal tracking, and continuous performance management.
          </p>
        </div>
        {/* Decorative background shapes */}
        <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(242,156,110,0.2) 0%, transparent 60%)', zIndex: 1 }}></div>
        <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(59,140,148,0.3) 0%, transparent 60%)', zIndex: 1 }}></div>
      </div>

      {/* Right Side - Login Form */}
      <div style={{ width: '500px', backgroundColor: '#fff', borderTopLeftRadius: '2rem', borderBottomLeftRadius: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem', boxShadow: '-20px 0 40px rgba(0,0,0,0.1)' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>Welcome Back</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Sign in to continue to your dashboard.</p>
        </div>

        {error && (
          <div style={{ background: '#fef2f2', color: '#ef4444', padding: '1rem', borderRadius: '0.8rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input type="email" className="form-input" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="input-group" style={{ marginBottom: '2rem' }}>
            <label className="input-label">Password</label>
            <input type="password" className="form-input" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1rem' }} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '3rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '1rem', fontSize: '0.85rem' }}>
          <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Demo Credentials:</h4>
          <ul style={{ color: 'var(--text-secondary)', listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <li><strong>HR:</strong> hr@performiq.com</li>
            <li><strong>Manager:</strong> manager@performiq.com</li>
            <li><strong>Employee:</strong> priya@performiq.com</li>
            <li style={{ marginTop: '0.5rem' }}><strong>Password:</strong> password123</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
