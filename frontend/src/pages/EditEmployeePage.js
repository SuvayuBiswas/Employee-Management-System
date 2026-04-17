import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { getEmployee, updateEmployee } from '../services/employeeService';

export default function EditEmployeePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getEmployee(id)
      .then(res => setEmployee(res.data))
      .catch(() => setError('Employee not found.'));
  }, [id]);

  const handleSubmit = async (data) => {
    await updateEmployee(id, data);
    navigate('/');
  };

  if (error) return <div className="error-banner">{error}</div>;
  if (!employee) return <p style={{ padding: '20px' }}>Loading...</p>;

  return (
    <div>
      <EmployeeForm
        title="Edit Employee"
        initial={employee}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
      />
    </div>
  );
}
