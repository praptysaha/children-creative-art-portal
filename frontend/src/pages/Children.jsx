
import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Children() {
  const { token } = useContext(AuthContext);

  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const [formData, setFormData] = useState({
    nickname: '',
    ageGroup: '',
    interests: '',
    bio: ''
  });

  const API_URL = 'https://little-creators-backend.onrender.com/api/children';

  // Fetch parent's children
  const fetchChildren = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/my-children`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load child profiles.');
      }

      setChildren(Array.isArray(data) ? data : data.children || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchChildren();
    }
  }, [token]);

  // Handle form inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      nickname: '',
      ageGroup: '',
      interests: '',
      bio: ''
    });

    setEditingId(null);
  };

  // Create or update child profile
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!formData.nickname.trim() || !formData.ageGroup) {
      setMessage('Please enter a nickname and select an age group.');
      return;
    }

    const payload = {
      nickname: formData.nickname.trim(),
      ageGroup: formData.ageGroup,
      interests: formData.interests
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      bio: formData.bio.trim()
    };

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save child profile.');
      }

      setMessage(
        editingId
          ? 'Child profile updated successfully!'
          : 'Child profile created successfully!'
      );

      resetForm();
      await fetchChildren();

    } catch (error) {
      setMessage(error.message);
    }
  };

  // Edit child profile
  const handleEdit = (child) => {
    setEditingId(child._id);

    setFormData({
      nickname: child.nickname || '',
      ageGroup: child.ageGroup || '',
      interests: Array.isArray(child.interests)
        ? child.interests.join(', ')
        : '',
      bio: child.bio || ''
    });

    setMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete child profile
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this child profile?'
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete child profile.');
      }

      setMessage('Child profile deleted successfully!');

      if (editingId === id) {
        resetForm();
      }

      await fetchChildren();

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="dashboard-page">

      <nav className="dashboard-navbar">
        <Link to="/dashboard" className="dashboard-brand">
          🎨 Little Creators
        </Link>

        <Link to="/dashboard" className="dashboard-home-link">
          ← Back to Dashboard
        </Link>
      </nav>

      <main className="dashboard-container">

        <div className="dashboard-heading">
          <h1>My Children 👧</h1>
          <p>
            Create and manage your children's creative profiles.
          </p>
        </div>

        {/* Child Profile Form */}
        <section className="parent-profile-card children-form-card">

          <div className="children-form-content">
            <h2>
              {editingId ? 'Edit Child Profile' : 'Create Child Profile'}
            </h2>

            <p className="children-form-subtitle">
              Add your child's details to get started.
            </p>

            {message && (
                <div className="children-message" role="status">
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Child's Nickname *</label>
                <input
                  type="text"
                  name="nickname"
                  placeholder="Enter a nickname"
                  value={formData.nickname}
                  onChange={handleChange}
                  maxLength="30"
                  required
                />
              </div>

              <div className="form-group">
                <label>Age Group *</label>
                <select
                  name="ageGroup"
                  value={formData.ageGroup}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select age group</option>
                  <option value="3-5">3–5 years</option>
                  <option value="6-8">6–8 years</option>
                  <option value="9-12">9–12 years</option>
                  <option value="13-16">13–16 years</option>
                </select>
              </div>

              <div className="form-group">
                <label>Creative Interests</label>
                <input
                  type="text"
                  name="interests"
                  placeholder="Drawing, Painting, Craft"
                  value={formData.interests}
                  onChange={handleChange}
                />
                <small>Separate multiple interests with commas.</small>
              </div>

              <div className="form-group">
                <label>Short Bio</label>
                <textarea
                  name="bio"
                  placeholder="Tell us about your child's creativity..."
                  value={formData.bio}
                  onChange={handleChange}
                  maxLength="200"
                  rows="4"
                />
                <small>{formData.bio.length}/200 characters</small>
              </div>

              <button type="submit" className="auth-button">
                {editingId ? 'Update Profile' : 'Create Profile'}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="children-cancel-button"
                  onClick={resetForm}
                >
                  Cancel Edit
                </button>
              )}

            </form>
          </div>
        </section>

        {/* Existing Child Profiles */}
        <section className="children-list-section">

          <h2>My Child Profiles</h2>

          {loading ? (
            <p>Loading child profiles...</p>
          ) : children.length === 0 ? (
            <div className="children-empty">
              <span>🧸</span>
              <h3>No child profiles yet</h3>
              <p>Create your first child profile using the form above.</p>
            </div>
          ) : (
            <div className="children-grid">

              {children.map((child) => (
                <div className="child-card" key={child._id}>

                  <div className="child-avatar">👧</div>

                  <h3>{child.nickname}</h3>

                  <p>
                    <strong>Age Group:</strong> {child.ageGroup} years
                  </p>

                  <p>
                    <strong>Interests:</strong>{' '}
                    {child.interests?.length
                      ? child.interests.join(', ')
                      : 'Not added'}
                  </p>

                  <p>
                    <strong>Bio:</strong> {child.bio || 'No bio added.'}
                  </p>

                  <div className="child-card-actions">

                    <button
                      type="button"
                      onClick={() => handleEdit(child)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(child._id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default Children;
