import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const HomePage = () => {
  const { customer, login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/v1/auth/login', { email });
      login(response.data.customer, response.data.token);
    } catch (error) {
      alert('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Welcome to QuickBite</h1>
      {customer ? (
        <div className="form-container">
          <h2>Hello, {customer.name}!</h2>
          <p>You are logged in.</p>
        </div>
      ) : (
        <form onSubmit={handleLogin} className="form-container">
          <h3>Login to order</h3>
          <div className="form-group">
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      )}
    </div>
  );
};

export default HomePage;
