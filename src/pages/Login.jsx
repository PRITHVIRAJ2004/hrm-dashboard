import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Auth } from '../context/DataContext.jsx';
import { FiLock } from 'react-icons/fi';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    setError('');
    const ok = Auth.login(username, password);
    if (ok) navigate('/dashboard', { replace: true });
    else setError('Invalid credentials. Try admin/admin123');
  };

  return (
    <div className="login-wrap">
      <motion.div
        className="card login-card"
        initial={{ opacity: 0, y: 16, scale:.98 }}
        animate={{ opacity: 1, y: 0, scale:1 }}
        transition={{ duration: .35 }}
      >
        <h2 className="login-title"><FiLock style={{marginRight:6}}/> Login</h2>
        <p className="hint">Use username <b>admin</b> and password <b>admin123</b></p>
        {error && <div style={{color:'#ef4444', margin:".6rem 0"}}>{error}</div>}
        <form onSubmit={submit} className="grid" style={{gap:'1rem', marginTop:'.5rem'}}>
          <div>
            <label className="label">Username</label>
            <input className="input" value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="admin" />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" className="input" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="admin123" />
          </div>
          <button className="btn" type="submit"><FiLock/> Sign in</button>
        </form>
      </motion.div>
    </div>
  );
}
