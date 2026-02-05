import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import WebInstances from './components/WebInstances';
import InstanceSettings from './components/InstanceSettings';
import AccountData from './components/AccountData';
import Login from './components/Login';
import BetaSettingsModal from './components/BetaSettingsModal';
import './App.css';

const RequireAuth = ({ children }) => {
  const token = localStorage.getItem('authToken');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const Layout = ({ children }) => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const [isBetaModalOpen, setIsBetaModalOpen] = React.useState(false);

  return (
    <div className="app-container">
      {!isLoginPage && <Sidebar onOpenBetaSettings={() => setIsBetaModalOpen(true)} />}
      <main className={!isLoginPage ? "main-content" : "login-content"}>
        {!isLoginPage && <Header />}
        {children}
      </main>
      <BetaSettingsModal isOpen={isBetaModalOpen} onClose={() => setIsBetaModalOpen(false)} />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          } />
          <Route path="/instances" element={
            <RequireAuth>
              <WebInstances />
            </RequireAuth>
          } />
          <Route path="/instances/:id/settings" element={
            <RequireAuth>
              <InstanceSettings />
            </RequireAuth>
          } />
          <Route path="/account" element={
            <RequireAuth>
              <AccountData />
            </RequireAuth>
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
