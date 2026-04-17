import React from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { createEmployee } from '../services/employeeService';

export default function AddEmployeePage() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await createEmployee(data);
    navigate('/');
  };

  return (
    <div>
      <EmployeeForm
        title="Add New Employee"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
      />
    </div>
  );
}
