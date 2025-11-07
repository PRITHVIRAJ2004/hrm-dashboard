import React, { useEffect, useMemo, useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import Card from '../components/Card.jsx';
import Skeleton from '../components/Skeleton.jsx';
import { FiUsers, FiLayers, FiActivity, FiUserCheck } from 'react-icons/fi';

function todayStr() {
  return new Date().toISOString().slice(0,10);
}

export default function Dashboard() {
  const { state } = useData();
  const [loading, setLoading] = useState(true);
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false), 350); return ()=>clearTimeout(t); },[]);
  const today = todayStr();

  const { attendancePct } = useMemo(() => {
    const total = state.employees.length;
    const day = state.attendanceByDate[today] || {};
    const present = Object.values(day).filter(v => v === 'present').length;
    const pct = total ? Math.round((present/total)*100) : 0;
    return { attendancePct: pct };
  }, [state, today]);

  if (loading) {
    return (
      <div className="grid responsive">
        <Skeleton height={120} />
        <Skeleton height={120} />
        <Skeleton height={120} />
        <Skeleton height={120} />
      </div>
    );
  }

  return (
    <div className="grid responsive">
      <Card className="kpi">
        <div className="label"><FiUsers style={{marginRight:6}}/> Total Employees</div>
        <div className="val">{state.employees.length}</div>
      </Card>
      <Card className="kpi">
        <div className="label"><FiLayers style={{marginRight:6}}/> Departments</div>
        <div className="val">{state.departments.length}</div>
      </Card>
      <Card className="kpi">
        <div className="label"><FiActivity style={{marginRight:6}}/> Attendance Today</div>
        <div className="val">{attendancePct}%</div>
      </Card>
      <Card className="kpi">
        <div className="label"><FiUserCheck style={{marginRight:6}}/> Active Status</div>
        <div className="val">{state.employees.filter(e=>e.status==='Active').length}</div>
      </Card>
    </div>
  );
}
