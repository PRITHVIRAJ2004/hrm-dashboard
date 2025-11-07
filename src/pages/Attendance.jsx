import React, { useEffect, useMemo, useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import { FiCheckCircle, FiXCircle, FiRotateCcw } from 'react-icons/fi';
import Skeleton from '../components/Skeleton.jsx';

function todayStr() { return new Date().toISOString().slice(0,10); }

export default function Attendance(){
  const { state, markAttendance } = useData();
  const [date, setDate] = useState(todayStr());
  const [loading, setLoading] = useState(true);
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false), 300); return ()=>clearTimeout(t); },[]);

  const day = state.attendanceByDate[date] || {};
  const present = Object.values(day).filter(v=>v==='present').length;
  const pct = state.employees.length ? Math.round((present/state.employees.length)*100) : 0;

  const set = (empId, status) => markAttendance(date, empId, status);

  const rows = useMemo(()=>state.employees, [state.employees]);

  if (loading) {
    return <div className="card"><Skeleton height={280} /></div>;
  }

  return (
    <div className="card">
      <div className="spread">
        <h3 style={{marginTop:0}}>Attendance</h3>
        <div className="hstack">
          <label className="label" style={{margin:0}}>Date</label>
          <input type="date" className="input" value={date} onChange={e=>setDate(e.target.value)} />
        </div>
      </div>
      <div className="hstack" style={{margin:'.5rem 0 1rem'}}>
        <div className="label">Present: {present}/{state.employees.length}</div>
        <div className="label">Today: {pct}%</div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Status</th>
            <th>Mark</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(e => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.dept || '-'}</td>
              <td>{day[e.id] || '-'}</td>
              <td className="hstack">
                <button className="btn secondary" onClick={()=>set(e.id,'present')}><FiCheckCircle/> Present</button>
                <button className="btn secondary" onClick={()=>set(e.id,'absent')}><FiXCircle/> Absent</button>
                <button className="btn danger" onClick={()=>set(e.id,'unset')}><FiRotateCcw/> Clear</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
