import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeTable from '../components/EmployeeTable';
import { getEmployees, deleteEmployee } from '../services/employeeService';

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchAll = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data);
      setError('');
    } catch {
      setError('Could not connect to backend. Make sure Spring Boot is running on port 8080.');
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await deleteEmployee(id);
      fetchAll();
    } catch {
      setError('Failed to delete employee.');
    }
  };

  const filtered = employees.filter(e =>
    `${e.firstName} ${e.lastName} ${e.department} ${e.role}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {error && <div className="error-banner">{error}</div>}
      <div className="section">
        <div className="section-header">
          <h2>All Employees ({employees.length})</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              className="search"
              placeholder="Search by name, dept, role..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button className="btn-primary" onClick={() => navigate('/add')}>
              + Add Employee
            </button>
          </div>
        </div>
        <EmployeeTable
          employees={filtered}
          onEdit={(emp) => navigate(`/edit/${emp.id}`)}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
