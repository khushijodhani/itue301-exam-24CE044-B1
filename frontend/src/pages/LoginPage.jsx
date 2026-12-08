import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { token, login } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  if (token) {
    return <Navigate to="/my-parcels" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }

    if (mode === 'register' && !name.trim()) {
      setError('Name is required for registration.');
      return;
    }

    // Task 1 local session preview before Task 2 backend integration
    const previewRole =
      mode === 'login' && email.toLowerCase().includes('agent')
        ? 'agent'
        : 'customer';

    const customerData = {
      id: 'preview-user-1',
      name: name.trim() || email.split('@')[0],
      email: email.trim().toLowerCase(),
      role: previewRole,
    };

    login(customerData, 'task1-preview-token');
    navigate(previewRole === 'agent' ? '/agent' : '/my-parcels');
  };

  return (
    <section className="card auth-card">
      <div className="tabs">
        <button
          type="button"
          className={`tab-btn ${mode === 'login' ? 'active' : ''}`}
          onClick={() => {
            setMode('login');
            setError('');
          }}
        >
          Login
        </button>
        <button
          type="button"
          className={`tab-btn ${mode === 'register' ? 'active' : ''}`}
          onClick={() => {
            setMode('register');
            setError('');
          }}
        >
          Register
        </button>
      </div>

      <h1 className="page-title" style={{ marginBottom: '0.35rem' }}>
        {mode === 'login' ? 'Sign in to SwiftParcel' : 'Create Customer Account'}
      </h1>
      <p className="page-subtitle" style={{ marginBottom: '1.25rem' }}>
        {mode === 'login'
          ? 'Book parcels, track deliveries, and manage shipments.'
          : 'Register as a customer to book and track your parcels.'}
      </p>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        {mode === 'register' && (
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Aarav Patel"
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>

        {mode === 'register' && (
          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Phone (optional)
            </label>
            <input
              id="phone"
              type="text"
              className="form-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9876543210"
            />
          </div>
        )}

        <button type="submit" className="btn btn-primary btn-full">
          {mode === 'login' ? 'Login' : 'Register'}
        </button>
      </form>
    </section>
  );
}
