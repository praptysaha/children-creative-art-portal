
import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function UploadArtwork() {
  const { token } = useContext(AuthContext);

  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState('');

  const [formData, setFormData] = useState({
    childId: '',
    title: '',
    description: '',
    category: '',
    image: null
  });

  // Fetch parent's child profiles
  useEffect(() => {
    const fetchChildren = async () => {
      try {
        const response = await fetch(
          'https://little-creators-backend.onrender.com/api/children/my-children',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load child profiles.');
        }

        const childList = Array.isArray(data)
          ? data
          : data.children || [];

        setChildren(childList);

      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchChildren();
    }
  }, [token]);

  // Handle text and select inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setMessage('Only JPG, PNG and WEBP images are allowed.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Image size must be less than 5 MB.');
      e.target.value = '';
      return;
    }

    setFormData({
      ...formData,
      image: file
    });

    setPreview(URL.createObjectURL(file));
    setMessage('');
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (
      !formData.childId ||
      !formData.title.trim() ||
      !formData.category ||
      !formData.image
    ) {
      setMessage('Please complete all required fields and select an image.');
      return;
    }

    try {
      const uploadData = new FormData();

      uploadData.append('childId', formData.childId);
      uploadData.append('title', formData.title.trim());
      uploadData.append('description', formData.description);
      uploadData.append('category', formData.category);
      uploadData.append('image', formData.image);

      const response = await fetch(
        'https://little-creators-backend.onrender.com/api/artworks',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: uploadData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Artwork upload failed.');
      }

      setMessage(
        data.message || 'Artwork uploaded successfully!'
      );

      setFormData({
        childId: '',
        title: '',
        description: '',
        category: '',
        image: null
      });

      setPreview(null);

      e.target.reset();

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="dashboard-page">

      {/* Navbar */}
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
          <h1>Upload Artwork 🎨</h1>

          <p>
            Share your child's creativity and celebrate their imagination.
          </p>
        </div>

        <section className="parent-profile-card artwork-form-card">

          <div className="artwork-form-content">

            <h2>Share a New Artwork</h2>

            <p className="children-form-subtitle">
              Add the artwork details below.
            </p>

            {message && (
              <div className="children-message" role="status">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* Select Child */}
              <div className="form-group">
                <label>Select Child *</label>

                {loading ? (
                  <p>Loading child profiles...</p>
                ) : children.length === 0 ? (
                  <p>
                    No child profiles found. Please create a child profile first.
                    <br />
                    <Link to="/children">Manage Children</Link>
                  </p>
                ) : (
                  <select
                    name="childId"
                    value={formData.childId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose a child</option>

                    {children.map((child) => (
                      <option key={child._id} value={child._id}>
                        {child.nickname}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Artwork Title */}
              <div className="form-group">
                <label>Artwork Title *</label>

                <input
                  type="text"
                  name="title"
                  placeholder="Enter artwork title"
                  value={formData.title}
                  onChange={handleChange}
                  maxLength="80"
                  required
                />
              </div>

              {/* Description */}
              <div className="form-group">
                <label>Description</label>

                <textarea
                  name="description"
                  placeholder="Tell us about this artwork..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  maxLength="500"
                />

                <small>
                  {formData.description.length}/500 characters
                </small>
              </div>

              {/* Category */}
              <div className="form-group">
                <label>Artwork Category *</label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  <option value="Drawing">Drawing</option>
                  <option value="Painting">Painting</option>
                  <option value="Craft">Craft</option>
                  <option value="Digital Art">Digital Art</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Image Upload */}
              <div className="form-group">
                <label>Artwork Image *</label>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  required
                />

                <small>
                  Supported formats: JPG, PNG, WEBP. Maximum size: 5 MB.
                </small>
              </div>

              {/* Image Preview */}
              {preview && (
                <div className="artwork-preview">
                  <h3>Image Preview</h3>

                  <img
                    src={preview}
                    alt="Artwork preview"
                  />
                </div>
              )}

              <button
                type="submit"
                className="auth-button"
                disabled={loading || children.length === 0}
              >
                Upload Artwork
              </button>

            </form>

          </div>
        </section>

        <p className="dashboard-privacy">
          🔒 Your child's privacy and safety matter to us.
        </p>

      </main>
    </div>
  );
}

export default UploadArtwork;
