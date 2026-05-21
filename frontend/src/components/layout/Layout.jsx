import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, CheckSquare, 
  Settings, LogOut, Bell, Search, Target,
  BarChart3, Users, ClipboardList, UserCheck, Star, Shield
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import api from '../../services/api';

export function Sidebar() {
  const location = useLocation();
  const path = location.pathname;
  const { user } = useAuthStore();

  const isActive = (route) => {
    if (route === '/') return path === '/';
    return path.startsWith(route);
  };

  return (
    <aside className="sidebar">
      <div className="logo-area">
        <div className="logo-icon"></div>
        <span>PerformIQ</span>
      </div>

      <div className="nav-section">
        <div className="nav-heading">HOME</div>
        <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>
          <LayoutDashboard size={18} />
          Dashboard
        </Link>
      </div>

      <div className="nav-section">
        <div className="nav-heading">REVIEWS</div>
        <Link to="/cycles" className={`nav-item ${isActive('/cycles') ? 'active' : ''}`}>
          <FileText size={18} />
          Review Cycles
        </Link>
        <Link to="/self-assessment" className={`nav-item ${isActive('/self-assessment') ? 'active' : ''}`}>
          <ClipboardList size={18} />
          Self Assessment
        </Link>
        <Link to="/peer-reviews" className={`nav-item ${isActive('/peer-reviews') ? 'active' : ''}`}>
          <Users size={18} />
          Peer Reviews
        </Link>
        {(user?.role === 'manager' || user?.role === 'hr') && (
          <Link to="/manager-evaluation" className={`nav-item ${isActive('/manager-evaluation') ? 'active' : ''}`}>
            <UserCheck size={18} />
            Evaluations
          </Link>
        )}
      </div>

      <div className="nav-section">
        <div className="nav-heading">TRACKING</div>
        <Link to="/goals" className={`nav-item ${isActive('/goals') ? 'active' : ''}`}>
          <Target size={18} />
          Goals & OKRs
        </Link>
        <Link to="/analytics" className={`nav-item ${isActive('/analytics') ? 'active' : ''}`}>
          <BarChart3 size={18} />
          Analytics
        </Link>
      </div>

      {user?.role === 'hr' && (
        <div className="nav-section">
          <div className="nav-heading">ADMIN</div>
          <Link to="/hr/config" className={`nav-item ${isActive('/hr/config') ? 'active' : ''}`}>
            <Shield size={18} />
            HR Config
          </Link>
        </div>
      )}
    </aside>
  );
}


export function Topbar() {
  const { logout, user } = useAuthStore();
  const navigate = useNavigate();
  const [notifCount, setNotifCount] = useState(0);
  const [showNotifs, setShowNotifs] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifs = async () => {
      try {
        const res = await api.get('/notifications');
        setNotifCount(res.data.data.unreadCount);
        setNotifications(res.data.data.notifications);
      } catch (e) { /* ignore */ }
    };
    fetchNotifs();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const markAllRead = async () => {
    try {
      await api.patch('/notifications/read-all');
      setNotifCount(0);
      setNotifications(n => n.map(x => ({ ...x, isRead: true })));
    } catch (e) { /* ignore */ }
  };

  return (
    <header className="topbar">
      <div className="search-bar">
        <Search size={18} color="var(--text-secondary)" />
        <input type="text" placeholder="Search..." />
      </div>

      <div className="user-actions">
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
          {user?.role} • {user?.department}
        </div>
        <div className="action-icon" style={{ position: 'relative' }}>
          <Bell size={20} onClick={() => setShowNotifs(!showNotifs)} />
          {notifCount > 0 && <span className="badge">{notifCount}</span>}
          {showNotifs && (
            <div className="notification-panel">
              <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '0.9rem' }}>Notifications</strong>
                <button className="btn btn-sm btn-secondary" onClick={markAllRead}>Mark all read</button>
              </div>
              {notifications.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No notifications</div>
              ) : (
                notifications.map(n => (
                  <div key={n._id} className={`notification-item ${n.isRead ? '' : 'unread'}`}>
                    <h4>{n.title}</h4>
                    <p>{n.body}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
        <div className="avatar" title={`${user?.name} — Click to logout`} onClick={handleLogout}>
          <LogOut size={16} color="var(--accent-red)" />
        </div>
      </div>
    </header>
  );
}

export function PageShell({ children }) {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Topbar />
        <div className="content-scroll">
          {children}
        </div>
      </main>
    </div>
  );
}
