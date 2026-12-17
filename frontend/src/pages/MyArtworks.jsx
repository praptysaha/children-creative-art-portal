
import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function MyArtworks() {
  const { token } = useContext(AuthContext);

  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const API_URL = 'https://little-creators-backend.onrender.com';

  // Fetch parent's artworks
  const fetchArtworks = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/artworks/my-artworks`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load artworks.');
      }

      setArtworks(Array.isArray(data) ? data : []);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchArtworks();
    }
  }, [token]);

  // Delete artwork
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this artwork?'
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API_URL}/api/artworks/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete artwork.');
      }

      setMessage('Artwork deleted successfully!');
      await fetchArtworks();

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
          <h1>My Artworks 🖼️</h1>
          <p>Explore and manage your children's uploaded creations.</p>
        </div>

        {message && (
          <div className="children-message" role="status">
            {message}
          </div>
        )}

        {loading ? (
          <p>Loading your artworks...</p>
        ) : artworks.length === 0 ? (
          <div className="children-empty">
            <span>🎨</span>
            <h3>No artworks uploaded yet</h3>
            <p>Share your child's first creative masterpiece!</p>

            <Link to="/upload-artwork">
              Upload Artwork
            </Link>
          </div>
        ) : (
          <div className="artworks-grid">

            {artworks.map((artwork) => (
              <div className="artwork-card" key={artwork._id}>

                <img
                  src={
                    artwork.image?.startsWith('http')
                      ? artwork.image
                      : `https://little-creators-backend.onrender.com${artwork.image}`
                  }
                  alt={artwork.title}
                  className="artwork-card-image"
                />

                <div className="artwork-card-content">

                  <h2>{artwork.title}</h2>

                  <p>
                    <strong>Child:</strong>{' '}
                    {artwork.child?.nickname || 'Unknown'}
                  </p>

                  <p>
                    <strong>Category:</strong> {artwork.category}
                  </p>

                  <p className="artwork-description">
                    {artwork.description || 'No description added.'}
                  </p>

                  <span className={`artwork-status ${artwork.status}`}>
                    {artwork.status === 'pending'
                      ? '⏳ Pending Approval'
                      : artwork.status === 'approved'
                      ? '✓ Approved'
                      : '✕ Rejected'}
                  </span>

                  <button
                    type="button"
                    className="artwork-delete-button"
                    onClick={() => handleDelete(artwork._id)}
                  >
                    Delete Artwork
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

export default MyArtworks;
