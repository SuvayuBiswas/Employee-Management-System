import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header>
      <div className="header-inner">
        <Link to="/" className="brand">Employee Management System</Link>
        <nav>
          <Link to="/" className={pathname === '/' ? 'nav-link active' : 'nav-link'}>
            All Employees
          </Link>
          <Link to="/add" className={pathname === '/add' ? 'nav-link active' : 'nav-link'}>
            + Add Employee
          </Link>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  logoutBtn: {
    marginLeft: '1rem',
    padding: '6px 14px',
    backgroundColor: '#ff4d4f',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  }
};
