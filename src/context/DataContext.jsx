import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const STORAGE_KEY = 'hrm_data_v1';
const AUTH_KEY = 'hrm_auth_v1';

const initialState = {
  departments: [
    { id: 'dept-1', name: 'Engineering' },
    { id: 'dept-2', name: 'HR' },
  ],
  employees: [
    { id: 'emp-1', name: 'John Doe', email: 'john@example.com', role: 'Developer', dept: 'Engineering', status: 'Active' },
    { id: 'emp-2', name: 'Jane Smith', email: 'jane@example.com', role: 'HR Manager', dept: 'HR', status: 'Active' },
  ],
  // attendanceByDate: { 'YYYY-MM-DD': { [empId]: 'present'|'absent' } }
  attendanceByDate: {},
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw);
    return { ...initialState, ...parsed };
  } catch {
    return initialState;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_EMPLOYEE':
      return { ...state, employees: [...state.employees, action.payload] };
    case 'UPDATE_EMPLOYEE':
      return {
        ...state,
        employees: state.employees.map(e => (e.id === action.payload.id ? action.payload : e)),
      };
    case 'DELETE_EMPLOYEE':
      return { ...state, employees: state.employees.filter(e => e.id !== action.payload) };
    case 'ADD_DEPARTMENT':
      return { ...state, departments: [...state.departments, action.payload] };
    case 'DELETE_DEPARTMENT':
      return {
        ...state,
        departments: state.departments.filter(d => d.id !== action.payload),
        employees: state.employees.map(e => (e.dept === action.payload ? { ...e, dept: '' } : e)),
      };
    case 'ASSIGN_DEPT': {
      const { empId, dept } = action.payload;
      return {
        ...state,
        employees: state.employees.map(e => (e.id === empId ? { ...e, dept } : e)),
      };
    }
    case 'MARK_ATTENDANCE': {
      const { date, empId, status } = action.payload; // status: 'present' | 'absent' | 'unset'
      const day = state.attendanceByDate[date] || {};
      const next = { ...day };
      if (status === 'unset') delete next[empId]; else next[empId] = status;
      return { ...state, attendanceByDate: { ...state.attendanceByDate, [date]: next } };
    }
    default:
      return state;
  }
}

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const actions = useMemo(() => ({
    addEmployee: (payload) => dispatch({ type: 'ADD_EMPLOYEE', payload }),
    updateEmployee: (payload) => dispatch({ type: 'UPDATE_EMPLOYEE', payload }),
    deleteEmployee: (id) => dispatch({ type: 'DELETE_EMPLOYEE', payload: id }),
    addDepartment: (payload) => dispatch({ type: 'ADD_DEPARTMENT', payload }),
    deleteDepartment: (id) => dispatch({ type: 'DELETE_DEPARTMENT', payload: id }),
    assignDept: (empId, dept) => dispatch({ type: 'ASSIGN_DEPT', payload: { empId, dept } }),
    markAttendance: (date, empId, status) => dispatch({ type: 'MARK_ATTENDANCE', payload: { date, empId, status } }),
  }), []);

  const value = useMemo(() => ({ state, ...actions }), [state, actions]);
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}

export const Auth = {
  login: (username, password) => {
    const ok = username === 'admin' && password === 'admin123';
    if (ok) localStorage.setItem(AUTH_KEY, 'true');
    return ok;
  },
  logout: () => localStorage.removeItem(AUTH_KEY),
  isAuthed: () => localStorage.getItem(AUTH_KEY) === 'true',
};
