import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080/api' });

// Attach JWT token to every request automatically
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// If token expires or is invalid, redirect to login
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const getEmployees   = ()           => API.get('/employees');
export const getEmployee    = (id)         => API.get(`/employees/${id}`);
export const createEmployee = (data)       => API.post('/employees', data);
export const updateEmployee = (id, data)   => API.put(`/employees/${id}`, data);
export const deleteEmployee = (id)         => API.delete(`/employees/${id}`);

// Auth
export const login    = (data) => axios.post('http://localhost:8080/api/auth/login', data);
export const register = (data) => axios.post('http://localhost:8080/api/auth/register', data);
