
import { useEffect, useState } from 'react';
import './Gallery.css';

const API_URL = 'https://little-creators-backend.onrender.com/api/artworks/approved';

function Gallery() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (data.success) {
          setArtworks(data.artworks);
        } else {
          setError('Unable to load artworks.');
        }
      } catch (err) {
        setError('Server connection failed. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchArtworks();
  }, []);

  if (loading) {
    return <div className="gallery-message">Loading artworks...</div>;
  }

  if (error) {
    return <div className="gallery-message">{error}</div>;
  }

  return (
    <div className="gallery-page">
      <section className="gallery-header">
        <h1>Little Creators Art Gallery</h1>
        <p>
          Explore beautiful artworks created by our little artists.
          Every artwork displayed here has been approved by our admin.
        </p>
      </section>

      {artworks.length === 0 ? (
        <div className="gallery-message">
          No approved artworks available yet.
        </div>
      ) : (
        <section className="gallery-grid">
          {artworks.map((artwork) => (
            <div className="gallery-card" key={artwork._id}>
              <img
                src={
                  artwork.image?.startsWith('http')
                    ? artwork.image
                    : `https://little-creators-backend.onrender.com${artwork.image}`
                }
                alt={artwork.title}
                className="gallery-image"
              />

              <div className="gallery-card-content">
                <span className="gallery-category">
                  {artwork.category}
                </span>

                <h3>{artwork.title}</h3>

                <p>{artwork.description}</p>

                <div className="gallery-artist">
                  <strong>Artist:</strong> {artwork.child?.nickname || 'Little Artist'}
                </div>

                <div className="gallery-age">
                  Age Group: {artwork.child?.ageGroup || 'Not specified'}
                </div>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default Gallery;
