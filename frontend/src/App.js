import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import EmployeeListPage from './pages/EmployeeListPage';
import AddEmployeePage from './pages/AddEmployeePage';
import EditEmployeePage from './pages/EditEmployeePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import './App.css';

// Protect routes — redirect to /login if no token
function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected routes */}
        <Route path="/" element={
          <PrivateRoute>
            <Navbar />
            <main>
              <Routes>
                <Route path="/"         element={<EmployeeListPage />} />
                <Route path="/add"      element={<AddEmployeePage />} />
                <Route path="/edit/:id" element={<EditEmployeePage />} />
              </Routes>
            </main>
          </PrivateRoute>
        } />
        <Route path="/add" element={
          <PrivateRoute>
            <Navbar />
            <main><AddEmployeePage /></main>
          </PrivateRoute>
        } />
        <Route path="/edit/:id" element={
          <PrivateRoute>
            <Navbar />
            <main><EditEmployeePage /></main>
          </PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}
