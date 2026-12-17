
import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const API_URL = 'https://little-creators-backend.onrender.com/api/community';

function AdminCommunity() {
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchPendingDiscussions = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/pending`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load discussions.');
      }

      setDiscussions(data.discussions || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && user?.role === 'admin') {
      fetchPendingDiscussions();
    }
  }, [token, user]);

  const handleModeration = async (id, action) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${action} this discussion?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}/${action}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Action failed.');
      }

      setMessage(data.message);

      setDiscussions((previous) =>
        previous.filter((discussion) => discussion._id !== id)
      );

    } catch (error) {
      setMessage(error.message);
    }
  };

  if (!token || user?.role !== 'admin') {
    return (
      <div className="dashboard-container">
        <h2>Access Denied!</h2>
        <button onClick={() => navigate('/admin/login')}>
          Admin Login
        </button>
      </div>
    );
  }

  return (
    <div className="admin-community-page">

      <header className="admin-community-header">
        <div>
          <h1>💬 Community Moderation</h1>
          <p>Review parent discussions before publishing.</p>
        </div>

        <button onClick={() => navigate('/admin/dashboard')}>
          Back to Dashboard
        </button>
      </header>

      <main className="admin-community-main">

        <div className="admin-community-title">
          <h2>Pending Discussions</h2>
          <span>{discussions.length} Pending</span>
        </div>

        {message && (
          <p className="admin-community-message">{message}</p>
        )}

        {loading ? (
          <p className="admin-community-empty">
            Loading discussions...
          </p>
        ) : discussions.length === 0 ? (
          <div className="admin-community-empty">
            <span>💬</span>
            <h3>No Pending Discussions</h3>
            <p>All submitted discussions have been reviewed.</p>
            <button onClick={fetchPendingDiscussions}>
              Refresh
            </button>
          </div>
        ) : (
          <div className="admin-community-grid">

            {discussions.map((discussion) => (
              <div
                className="admin-community-card"
                key={discussion._id}
              >
                <div className="admin-community-card-top">
                  <span className="admin-community-status">
                    Pending Review
                  </span>
                  <span>💬</span>
                </div>

                <h3>{discussion.title}</h3>

                <p className="admin-community-content">
                  {discussion.content}
                </p>

                <div className="admin-community-author">
                  <strong>Parent:</strong>{' '}
                  {discussion.parent?.parentName || 'Unknown'}
                </div>

                <div className="admin-community-date">
                  {new Date(discussion.createdAt).toLocaleDateString()}
                </div>

                <div className="admin-community-actions">
                  <button
                    className="approve-discussion-btn"
                    onClick={() =>
                      handleModeration(discussion._id, 'approve')
                    }
                  >
                    ✓ Approve
                  </button>

                  <button
                    className="reject-discussion-btn"
                    onClick={() =>
                      handleModeration(discussion._id, 'reject')
                    }
                  >
                    ✕ Reject
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}

      </main>
    </div>
  );
}

export default AdminCommunity;
