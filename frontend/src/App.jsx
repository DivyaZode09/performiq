import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { PageShell } from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import ReviewCycles from './pages/ReviewCycles';
import SelfAssessment from './pages/SelfAssessment';
import PeerReviews from './pages/PeerReviews';
import ManagerEvaluation from './pages/ManagerEvaluation';
import Goals from './pages/Goals';
import Analytics from './pages/Analytics';
import HRConfig from './pages/HRConfig';
import AIAssistant from './components/AIAssistant';
import useAuthStore from './store/authStore';

const ProtectedRoute = ({ children, roles }) => {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user?.role)) return <Navigate to="/" replace />;
  return children;
};

const Page = ({ children, roles }) => (
  <ProtectedRoute roles={roles}>
    <PageShell>{children}</PageShell>
    <AIAssistant />
  </ProtectedRoute>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Page><Dashboard /></Page>} />
        <Route path="/cycles" element={<Page><ReviewCycles /></Page>} />
        <Route path="/self-assessment" element={<Page><SelfAssessment /></Page>} />
        <Route path="/peer-reviews" element={<Page><PeerReviews /></Page>} />
        <Route path="/manager-evaluation" element={<Page roles={['manager', 'hr']}><ManagerEvaluation /></Page>} />
        <Route path="/goals" element={<Page><Goals /></Page>} />
        <Route path="/analytics" element={<Page><Analytics /></Page>} />
        <Route path="/hr/config" element={<Page roles={['hr']}><HRConfig /></Page>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
