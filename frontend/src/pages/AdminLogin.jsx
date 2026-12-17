
import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function AdminLogin() {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      alert('Please enter your email and password.');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        'https://little-creators-backend.onrender.com/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: formData.email.trim(),
            password: formData.password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Admin login failed.');
        return;
      }

      // Verify Admin Role
      if (data.user.role !== 'admin') {
        alert('Access denied! Admin account required.');
        return;
      }

      // Save Admin Authentication
      login(data.user, data.token);

      alert('Admin login successful! Welcome to Little Creators.');

      navigate('/admin/dashboard');

    } catch (error) {
      console.error('Admin Login Error:', error);
      alert('Unable to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-brand">
          <span className="auth-logo">🎨</span>
          <h2>Little Creators</h2>
        </div>

        <h1>Admin Login</h1>

        <p className="auth-subtitle">
          Welcome back! Login to manage Little Creators.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter admin email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter admin password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Admin Login'}
          </button>

        </form>

        <p className="auth-switch">
          Parent account? <Link to="/login">Parent Login</Link>
        </p>

        <p className="auth-privacy">
          Authorized administrators only.
        </p>

      </div>
    </div>
  );
}

export default AdminLogin;
