
import { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    alert('You have been logged out successfully.');
    navigate('/login');
  };

  return (
    <div className="dashboard-page">

      {/* Dashboard Navbar */}
      <nav className="dashboard-navbar">
        <Link to="/" className="dashboard-brand">
          🎨 Little Creators
        </Link>

        <div className="dashboard-nav-actions">
          <span>Hi, {user?.parentName || 'Parent'}</span>

          <Link to="/" className="dashboard-home-link">
            Home
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="dashboard-logout"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <main className="dashboard-container">

        <div className="dashboard-heading">
          <h1>Parent Dashboard</h1>

          <p>
            Welcome back, {user?.parentName || 'Parent'}!
            Manage your family's creative journey here.
          </p>
        </div>

        {/* Parent Information */}
        <section className="parent-profile-card">
          <div className="profile-icon">👤</div>

          <div>
            <h2>Parent Information</h2>

            <p>
              <strong>Name:</strong>{' '}
              {user?.parentName || 'Parent'}
            </p>

            <p>
              <strong>Email:</strong>{' '}
              {user?.email || 'Not available'}
            </p>
          </div>
        </section>

        {/* Dashboard Features */}
        <section className="dashboard-features">

          <div className="dashboard-feature-card">
            <div className="feature-icon">👧</div>
            <h2>My Children</h2>
            <p>
              Create and manage your children's profiles.
            </p>
            <button
                type="button"
                onClick={() => navigate('/children')}
            >
                Manage Children
            </button>
          </div>

          <div className="dashboard-feature-card">
            <div className="feature-icon">🎨</div>
            <h2>Upload Artwork</h2>
            <p>
              Share your children's creativity with the community.
            </p>
            <button
                type="button"
                onClick={() => navigate('/upload-artwork')}
            >
            Upload Artwork
            </button>
          </div>

          <div className="dashboard-feature-card">
            <div className="feature-icon">🖼️</div>
            <h2>My Artworks</h2>
            <p>
              View and manage your submitted artworks.
            </p>
            <button
                type="button"
                onClick={() => navigate('/my-artworks')}
            >
                View Artworks
            </button>
          </div>

          <div className="dashboard-feature-card">
            <div className="feature-icon">💬</div>
            <h2>Community</h2>
            <p>
              Connect with other parents and share ideas.
            </p>
            <button
                type="button"
                onClick={() => navigate('/community')}
            >
                Visit Community
            </button>
          </div>

        </section>

        <p className="dashboard-privacy">
          🔒 Your family's privacy and safety matter to us.
        </p>

      </main>
    </div>
  );
}

export default Dashboard;
