import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiUsers, FiLayers, FiCalendar, FiMenu } from 'react-icons/fi';

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="sidebar-toggle" onClick={() => setOpen(v=>!v)} aria-label="Toggle navigation">
        <FiMenu size={20} />
      </button>
      <aside className={`sidebar ${open ? 'open' : ''}`} onClick={()=>setOpen(false)}>
        <div className="sidebar-inner" onClick={(e)=>e.stopPropagation()}>
          <div className="sidebar-brand">HRM</div>
          <nav className="sidebar-nav">
            <NavLink to="/dashboard">
              <FiHome />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/employees">
              <FiUsers />
              <span>Employees</span>
            </NavLink>
            <NavLink to="/departments">
              <FiLayers />
              <span>Departments</span>
            </NavLink>
            <NavLink to="/attendance">
              <FiCalendar />
              <span>Attendance</span>
            </NavLink>
          </nav>
        </div>
      </aside>
    </>
  );
}
