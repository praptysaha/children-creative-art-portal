
import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const API_URL = 'https://little-creators-backend.onrender.com/api/artworks';
<img
  src={
    artwork.image?.startsWith('http')
      ? artwork.image
      : `https://little-creators-backend.onrender.com${artwork.image}`
  }
  alt={artwork.title}
/>

function AdminArtworks() {
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchPendingArtworks = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/pending`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load artworks.');
      }

      setArtworks(data.artworks || []);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && user?.role === 'admin') {
      fetchPendingArtworks();
    }
  }, [token, user]);

  const handleModeration = async (id, action) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${action} this artwork?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/${id}/${action}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Action failed.');
      }

      setMessage(data.message);
      setArtworks((previous) =>
        previous.filter((artwork) => artwork._id !== id)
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
    <div className="admin-artworks-page">
      <header className="admin-artworks-header">
        <div>
          <h1>🎨 Artwork Moderation</h1>
          <p>Review children's artwork before publishing.</p>
        </div>

        <button onClick={() => navigate('/admin/dashboard')}>
          Back to Dashboard
        </button>
      </header>

      <main className="admin-artworks-main">
        <div className="admin-artworks-title">
          <h2>Pending Artworks</h2>
          <span>{artworks.length} Pending</span>
        </div>

        {message && (
          <p className="admin-artworks-message">{message}</p>
        )}

        {loading ? (
          <p className="admin-artworks-empty">Loading artworks...</p>
        ) : artworks.length === 0 ? (
          <div className="admin-artworks-empty">
            <span>🎨</span>
            <h3>No Pending Artworks</h3>
            <p>All submitted artworks have been reviewed.</p>
            <button onClick={fetchPendingArtworks}>
              Refresh
            </button>
          </div>
        ) : (
          <div className="admin-artworks-grid">
            {artworks.map((artwork) => (
              <div className="admin-artwork-card" key={artwork._id}>
                <img
                  src={`${IMAGE_URL}${artwork.image}`}
                  alt={artwork.title}
                />

                <div className="admin-artwork-details">
                  <span className="admin-artwork-status">
                    Pending Review
                  </span>

                  <h3>{artwork.title}</h3>

                  <p>
                    <strong>Category:</strong> {artwork.category}
                  </p>

                  <p>
                    <strong>Child:</strong>{' '}
                    {artwork.child?.nickname || 'Unknown'}
                  </p>

                  <p>
                    <strong>Age Group:</strong>{' '}
                    {artwork.child?.ageGroup || 'N/A'}
                  </p>

                  <p>
                    <strong>Parent:</strong>{' '}
                    {artwork.parent?.parentName || 'Unknown'}
                  </p>

                  <p className="admin-artwork-description">
                    {artwork.description || 'No description provided.'}
                  </p>

                  <div className="admin-artwork-actions">
                    <button
                      className="approve-artwork-btn"
                      onClick={() =>
                        handleModeration(artwork._id, 'approve')
                      }
                    >
                      ✓ Approve
                    </button>

                    <button
                      className="reject-artwork-btn"
                      onClick={() =>
                        handleModeration(artwork._id, 'reject')
                      }
                    >
                      ✕ Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminArtworks;
