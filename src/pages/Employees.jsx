import React, { useEffect, useMemo, useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import { uid } from '../utils/id';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';
import Skeleton from '../components/Skeleton.jsx';

export default function Employees() {
  const { state, addEmployee, updateEmployee, deleteEmployee, assignDept } = useData();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name:'', email:'', role:'', dept:'', status:'Active' });
  const [loading, setLoading] = useState(true);
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false), 300); return ()=>clearTimeout(t); },[]);

  const startEdit = (emp) => { setEditing(emp.id); setForm(emp); };
  const cancel = () => { setEditing(null); setForm({ name:'', email:'', role:'', dept:'', status:'Active' }); };
  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    if (editing) {
      updateEmployee(form);
    } else {
      addEmployee({ ...form, id: uid('emp') });
    }
    cancel();
  };

  const deptOptions = useMemo(() => [''].concat(state.departments.map(d=>d.name)), [state.departments]);

  if (loading) {
    return (
      <div className="grid" style={{gap:'1rem'}}>
        <div className="card"><Skeleton height={200}/></div>
        <div className="card"><Skeleton height={320}/></div>
      </div>
    );
  }

  return (
    <div className="grid" style={{gap:'1rem'}}>
      <div className="card">
        <h3 style={{marginTop:0}}>{editing ? 'Edit Employee' : 'Add Employee'}</h3>
        <form onSubmit={submit} className="form">
          <div className="form-row">
            <div>
              <label className="label">Name</label>
              <input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
            </div>
            <div>
              <label className="label">Email</label>
              <input className="input" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
            </div>
          </div>
          <div className="form-row" style={{marginTop:'.8rem'}}>
            <div>
              <label className="label">Role</label>
              <input className="input" value={form.role} onChange={e=>setForm({...form, role:e.target.value})} />
            </div>
            <div>
              <label className="label">Department</label>
              <select className="select" value={form.dept} onChange={e=>setForm({...form, dept:e.target.value})}>
                {deptOptions.map(d => <option key={d} value={d}>{d || 'Unassigned'}</option>)}
              </select>
            </div>
          </div>
          <div style={{marginTop:'.8rem'}}>
            <label className="label">Status</label>
            <select className="select" value={form.status} onChange={e=>setForm({...form, status:e.target.value})}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
          <div className="hstack" style={{marginTop:'1rem'}}>
            <button className="btn" type="submit">{editing ? 'Update' : <><FiPlus/> Add</>}</button>
            {editing && <button type="button" className="btn secondary" onClick={cancel}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="card">
        <div className="spread">
          <h3 style={{marginTop:0}}>Employees</h3>
          <div className="label">{state.employees.length} total</div>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {state.employees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.role}</td>
                <td>
                  <select className="select" value={emp.dept} onChange={e=>assignDept(emp.id, e.target.value)}>
                    {deptOptions.map(d => <option key={d} value={d}>{d || 'Unassigned'}</option>)}
                  </select>
                </td>
                <td>
                  <span style={{color: emp.status==='Active' ? '#22c55e' : '#94a3b8'}}>{emp.status}</span>
                </td>
                <td className="hstack">
                  <button className="btn secondary" onClick={()=>startEdit(emp)}><FiEdit2/> Edit</button>
                  <button className="btn danger" onClick={()=>deleteEmployee(emp.id)}><FiTrash2/> Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
