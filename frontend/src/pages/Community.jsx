
import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Community() {
  const { token, user } = useContext(AuthContext);

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const [approvedPosts, setApprovedPosts] = useState([]);
  const [feedLoading, setFeedLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });

  const API_URL = 'https://little-creators-backend.onrender.com/api/community';

  // Fetch parent's own discussion posts
  const fetchPosts = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/my-posts`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load posts.');
      }

      setPosts(Array.isArray(data) ? data : []);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all admin-approved community posts
  const fetchApprovedPosts = async () => {
    try {
      setFeedLoading(true);

      const response = await fetch(`${API_URL}/approved-posts`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to load community feed.'
        );
      }

      setApprovedPosts(Array.isArray(data) ? data : []);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setFeedLoading(false);
    }
  };

  // Load discussions when user logs in
  useEffect(() => {
    if (token) {
      fetchPosts();
      fetchApprovedPosts();
    }
  }, [token]);

  // Handle form inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Create discussion post
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!formData.title.trim() || !formData.content.trim()) {
      setMessage('Please enter both title and content.');
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to create post.');
      }

      setMessage(data.message);

      setFormData({
        title: '',
        content: ''
      });

      await fetchPosts();

    } catch (error) {
      setMessage(error.message);
    }
  };

  // Delete discussion post
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this discussion?'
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
        throw new Error(data.message || 'Unable to delete post.');
      }

      setMessage(data.message);
      await fetchPosts();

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
          <h1>Parent Community 💬</h1>
          <p>
            Connect with other parents and share creative ideas.
          </p>
        </div>

        {/* Create Discussion */}
        <section className="parent-profile-card artwork-form-card">
          <div className="artwork-form-content">

            <h2>Create a Discussion</h2>

            <p className="children-form-subtitle">
              Share your thoughts and experiences with other parents.
            </p>

            {message && (
              <div className="children-message" role="status">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Discussion Title *</label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter discussion title"
                  value={formData.title}
                  onChange={handleChange}
                  maxLength="100"
                  required
                />
              </div>

              <div className="form-group">
                <label>Your Message *</label>
                <textarea
                  name="content"
                  placeholder="Write something to share with the community..."
                  value={formData.content}
                  onChange={handleChange}
                  rows="5"
                  maxLength="1000"
                  required
                />
                <small>
                  {formData.content.length}/1000 characters
                </small>
              </div>

              <button type="submit" className="auth-button">
                Publish Discussion
              </button>

            </form>
          </div>
        </section>

        {/* My Discussions */}
        <section className="children-list-section">
          <h2>My Discussions</h2>

          {loading ? (
            <p>Loading discussions...</p>
          ) : posts.length === 0 ? (
            <div className="children-empty">
              <span>💬</span>
              <h3>No discussions yet</h3>
              <p>Start your first discussion with other parents!</p>
            </div>
          ) : (
            <div className="community-posts-grid">

              {posts.map((post) => (
                <article
                  className="community-post-card"
                  key={post._id}
                >

                  <h3>{post.title}</h3>

                  <p className="community-author">
                    Posted by {user?.parentName || 'Parent'}
                  </p>

                  <p className="community-post-content">
                    {post.content}
                  </p>

                  <span className={`artwork-status ${post.status}`}>
                    {post.status === 'pending'
                      ? '⏳ Pending Approval'
                      : post.status === 'approved'
                      ? '✓ Approved'
                      : '✕ Rejected'}
                  </span>

                  <button
                    type="button"
                    className="artwork-delete-button"
                    onClick={() => handleDelete(post._id)}
                  >
                    Delete Discussion
                  </button>

                </article>
              ))}

            </div>
          )}
        </section>

        {/* Approved Community Feed */}
        <section className="children-list-section">
          <h2>Community Feed 🌍</h2>

          <p className="children-form-subtitle">
            Explore discussions shared by other parents.
          </p>

          {feedLoading ? (
            <p>Loading community feed...</p>
          ) : approvedPosts.length === 0 ? (
            <div className="children-empty">
              <span>🌱</span>
              <h3>No approved discussions yet</h3>
              <p>
                Approved discussions from parents will appear here.
              </p>
            </div>
          ) : (
            <div className="community-posts-grid">

              {approvedPosts.map((post) => (
                <article
                  className="community-post-card"
                  key={post._id}
                >

                  <h3>{post.title}</h3>

                  <p className="community-author">
                    Posted by {post.parent?.parentName || 'Parent'}
                  </p>

                  <p className="community-post-content">
                    {post.content}
                  </p>

                  <span className="artwork-status approved">
                    ✓ Admin Approved
                  </span>

                </article>
              ))}

            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default Community;
