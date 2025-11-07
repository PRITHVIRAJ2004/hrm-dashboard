import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Auth } from '../context/DataContext.jsx';
import Sidebar from './Sidebar.jsx';
import { FiLogOut } from 'react-icons/fi';

export default function Layout() {
  const navigate = useNavigate();
  const logout = () => {
    Auth.logout();
    navigate('/login', { replace: true });
  };
  return (
    <div className="app with-sidebar">
      <Sidebar />
      <div className="content">
        <header className="topbar">
          <div className="brand">HRM Dashboard</div>
          <div style={{flex:1}} />
          <button className="btn secondary" onClick={logout}><FiLogOut style={{marginRight:6}}/>Logout</button>
        </header>
        <main className="container">
          <Outlet />
        </main>
        <div className="footer">Built with React + SCSS</div>
      </div>
    </div>
  );
}
