
import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function AdminDashboard() {
  const navigate = useNavigate();

  const { user, token, logout } = useContext(AuthContext);

  const [statistics, setStatistics] = useState({
    totalParents: 0,
    totalChildren: 0,
    totalArtworks: 0,
    pendingArtworks: 0,
    pendingDiscussions: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch(
          'https://little-creators-backend.onrender.com/api/admin/dashboard',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load dashboard.');
        }

        setStatistics(data.statistics);

      } catch (error) {
        console.error('Dashboard Error:', error);
        alert(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (token && user?.role === 'admin') {
      fetchDashboardData();
    }
  }, [token, user]);

  const handleLogout = () => {
    logout();
    alert('Admin logged out successfully!');
    navigate('/admin/login');
  };

  const dashboardCards = [
    {
      title: 'Total Parents',
      value: statistics.totalParents,
      icon: '👨‍👩‍👧'
    },
    {
      title: 'Total Children',
      value: statistics.totalChildren,
      icon: '🧒'
    },
    {
      title: 'Total Artworks',
      value: statistics.totalArtworks,
      icon: '🎨'
    },
    {
      title: 'Pending Artworks',
      value: statistics.pendingArtworks,
      icon: '⏳'
    },
    {
      title: 'Pending Discussions',
      value: statistics.pendingDiscussions,
      icon: '💬'
    }
  ];

  if (!token || user?.role !== 'admin') {
    return (
      <div className="dashboard-container">
        <h2>Access Denied!</h2>
        <p>Admin permission is required to access this page.</p>
        <button onClick={() => navigate('/admin/login')}>
          Go to Admin Login
        </button>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">

      <header className="admin-header">
        <div>
          <h1>🎨 Little Creators</h1>
          <p>Admin Control Panel</p>
        </div>

        <div className="admin-profile">
          <span>Welcome, {user?.parentName || 'Admin'}</span>
          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="admin-main">

        <div className="admin-welcome">
          <h2>Admin Dashboard</h2>
          <p>Manage and monitor the Little Creators platform.</p>
        </div>

        {loading ? (
          <p>Loading dashboard statistics...</p>
        ) : (
          <div className="admin-stats-grid">
            {dashboardCards.map((card, index) => (
              <div className="admin-stat-card" key={index}>
                <div className="admin-stat-icon">
                  {card.icon}
                </div>

                <div>
                  <h3>{card.value}</h3>
                  <p>{card.title}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Content Management Section */}
        <div className="admin-management-section">

          <h2>Content Management</h2>

          <div className="admin-management-card">

            <div className="admin-management-icon">
              🎨
            </div>

            <div className="admin-management-info">
              <h3>Artwork Moderation</h3>

              <p>
                Review, approve or reject children's submitted artworks.
              </p>
            </div>

            <button
              onClick={() => navigate('/admin/artworks')}
            >
              Manage Artworks →
            </button>

          </div>
        </div>

        {/* Admin Management Card */}
        <div className="admin-management-card">
            <div className="admin-management-icon">💬</div>

            <div className="admin-management-info">
                <h3>Community Moderation</h3>
                <p>
                Review, approve or reject discussions submitted by parents.
                </p>
            </div>

            <button onClick={() => navigate('/admin/community')}>
                Manage Community →
            </button>
        </div>

      </main>
    </div>
  );
}

export default AdminDashboard;
