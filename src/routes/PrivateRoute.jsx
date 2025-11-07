import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Auth } from '../context/DataContext.jsx';

export default function PrivateRoute() {
  return Auth.isAuthed() ? <Outlet /> : <Navigate to="/login" replace />;
}
