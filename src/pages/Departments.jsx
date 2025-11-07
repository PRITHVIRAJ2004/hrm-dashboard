import React, { useEffect, useMemo, useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import { uid } from '../utils/id';
import { FiPlus, FiTrash2 } from 'react-icons/fi';
import Skeleton from '../components/Skeleton.jsx';

export default function Departments() {
  const { state, addDepartment, deleteDepartment } = useData();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false), 300); return ()=>clearTimeout(t); },[]);

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addDepartment({ id: uid('dept'), name: name.trim() });
    setName('');
  };

  const counts = useMemo(() => {
    const map = Object.fromEntries(state.departments.map(d=>[d.name,0]));
    state.employees.forEach(e => { if (e.dept in map) map[e.dept]++; });
    return map;
  }, [state.departments, state.employees]);

  if (loading) {
    return (
      <div className="grid" style={{gap:'1rem'}}>
        <div className="card"><Skeleton height={90} /></div>
        <div className="card"><Skeleton height={240} /></div>
      </div>
    );
  }

  return (
    <div className="grid" style={{gap:'1rem'}}>
      <div className="card">
        <h3 style={{marginTop:0}}>Add Department</h3>
        <form onSubmit={submit} className="hstack">
          <input className="input" placeholder="Department name" value={name} onChange={e=>setName(e.target.value)} />
          <button className="btn" type="submit"><FiPlus/> Add</button>
        </form>
      </div>
      <div className="card">
        <h3 style={{marginTop:0}}>Departments</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Employees</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {state.departments.map(d => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td>{counts[d.name] ?? 0}</td>
                <td>
                  <button className="btn danger" onClick={()=>deleteDepartment(d.name)}><FiTrash2/> Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
