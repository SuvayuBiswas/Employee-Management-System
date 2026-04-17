import React, { useState, useEffect } from 'react';

const EMPTY = { firstName: '', lastName: '', email: '', department: '', role: '', salary: '' };

export default function EmployeeForm({ title, onSubmit, initial, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  useEffect(() => { setForm(initial || EMPTY); }, [initial]);

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required';
    else if (form.firstName.trim().length < 2) e.firstName = 'Min 2 characters';

    if (!form.lastName.trim()) e.lastName = 'Last name is required';
    else if (form.lastName.trim().length < 2) e.lastName = 'Min 2 characters';

    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email format';

    if (!form.department.trim()) e.department = 'Department is required';
    if (!form.role.trim()) e.role = 'Role is required';

    if (!form.salary && form.salary !== 0) e.salary = 'Salary is required';
    else if (isNaN(form.salary) || Number(form.salary) < 0) e.salary = 'Enter a valid positive number';

    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    setApiError('');
    try {
      await onSubmit({ ...form, salary: parseFloat(form.salary) });
    } catch (err) {
      const msg = err.response?.data?.messages
        ? Object.values(err.response.data.messages).join(', ')
        : 'Failed to save. Please try again.';
      setApiError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-card">
      <h2>{title || 'Employee Form'}</h2>
      {apiError && <div className="error-banner" style={{ marginBottom: '12px' }}>{apiError}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="field">
            <input name="firstName" placeholder="First Name *" value={form.firstName}
              onChange={handleChange} className={errors.firstName ? 'input-error' : ''} />
            {errors.firstName && <span className="field-error">{errors.firstName}</span>}
          </div>
          <div className="field">
            <input name="lastName" placeholder="Last Name *" value={form.lastName}
              onChange={handleChange} className={errors.lastName ? 'input-error' : ''} />
            {errors.lastName && <span className="field-error">{errors.lastName}</span>}
          </div>
        </div>
        <div className="form-row">
          <div className="field">
            <input name="email" type="email" placeholder="Email *" value={form.email}
              onChange={handleChange} className={errors.email ? 'input-error' : ''} />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>
          <div className="field">
            <input name="department" placeholder="Department *" value={form.department}
              onChange={handleChange} className={errors.department ? 'input-error' : ''} />
            {errors.department && <span className="field-error">{errors.department}</span>}
          </div>
        </div>
        <div className="form-row">
          <div className="field">
            <input name="role" placeholder="Role / Designation *" value={form.role}
              onChange={handleChange} className={errors.role ? 'input-error' : ''} />
            {errors.role && <span className="field-error">{errors.role}</span>}
          </div>
          <div className="field">
            <input name="salary" type="number" placeholder="Salary *" value={form.salary}
              onChange={handleChange} className={errors.salary ? 'input-error' : ''} />
            {errors.salary && <span className="field-error">{errors.salary}</span>}
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Saving...' : (initial?.id ? 'Update Employee' : 'Add Employee')}
          </button>
          {onCancel && (
            <button type="button" className="btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
