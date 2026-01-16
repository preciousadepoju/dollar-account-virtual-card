
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import Dashboard from './pages/Dashboard';
import VirtualCards from './pages/VirtualCards';
import Transactions from './pages/Transactions';
import Settings from './pages/Settings';
import USDDetails from './pages/USDDetails';
import ComponentsDemo from './pages/ComponentsDemo';
import Layout from './components/Layout';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Mock login for demo purposes
  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/signup" element={<SignUpPage />} />
        
        <Route element={<Layout onLogout={handleLogout} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/cards" element={<VirtualCards />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/details" element={<USDDetails />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/components" element={<ComponentsDemo />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
