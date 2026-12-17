
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import './App.css';

import { Routes, Route, Link } from 'react-router-dom';
import UploadArtwork from './pages/UploadArtwork';

import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Children from './pages/Children';
import ProtectedRoute from './components/ProtectedRoute';
import MyArtworks from './pages/MyArtworks';
import Community from './pages/Community';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminArtworks from './pages/AdminArtworks';
import AdminCommunity from './pages/AdminCommunity';
import Gallery from './pages/Gallery';

const artworks = [
  {
    title: 'Magical Rainbow',
    artist: 'A little artist',
    category: 'Painting',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600',
    color: 'pink'
  },
  {
    title: 'Colorful Imagination',
    artist: 'Creative little mind',
    category: 'Drawing',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600',
    color: 'purple'
  },
  {
    title: 'Nature & Dreams',
    artist: 'Young creator',
    category: 'Craft',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600',
    color: 'yellow'
  }
];

function Home() {
  const { user, isAuthenticated, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    alert('You have been logged out successfully.');
  };

  return (
    <div className="app">

      <nav className="navbar">
        <Link to="/" className="brand">
          <span className="brand-icon">✿</span>
          <span>
            little<span className="brand-highlight">creators</span>
          </span>
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <Link to="/gallery">Art Gallery</Link>
          <a href="#categories">Explore</a>
          <Link to="/community">Community</Link>
        </div>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <span className="login-link">
                Hi, {user?.parentName || 'Parent'}
              </span>

              <Link to="/dashboard" className="login-link">
                Dashboard
              </Link>

              <button
                type="button"
                className="nav-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-link">
                Log in
              </Link>

              <Link to="/register" className="nav-button">
                Join our community ↗
              </Link>
            </>
          )}
        </div>
      </nav>

      <main>

        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span>✦</span> A little space for big imaginations
            </div>

            <h1>
              Every little artist
              <br />
              has a <span>big story</span>
              <br />
              to tell.
            </h1>

            <p className="hero-description">
              A joyful place where children share their creativity,
              parents connect, and every masterpiece gets the love it deserves.
            </p>

            <div className="hero-buttons">
              <a href="#gallery" className="primary-button">
                Explore artworks <span>↗</span>
              </a>

              <Link to="/community"     className="secondary-button">
                Discover our community
              </Link>
            </div>

            <div className="hero-trust">
              <div className="avatar-stack">
                <span>👩🏻</span>
                <span>👨🏽</span>
                <span>👩🏾</span>
              </div>

              <p>
                <strong>A community that cares</strong>
                <br />
                Growing together, creating together.
              </p>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-circle"></div>

            <div className="floating-note note-one">
              ✦ Dream big!
            </div>

            <div className="floating-note note-two">
              ♡ Keep creating
            </div>

            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900"
              alt="Colorful creative artwork"
            />

            <div className="art-caption">
              <span className="caption-icon">🎨</span>

              <div>
                <strong>Little hands, big dreams</strong>
                <small>Celebrate every creation</small>
              </div>
            </div>

            <span className="sparkle sparkle-one">✳</span>
            <span className="sparkle sparkle-two">✦</span>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats">
          <div>
            <strong>100%</strong>
            <span>Creativity encouraged</span>
          </div>

          <div>
            <strong>♡</strong>
            <span>Positive community</span>
          </div>

          <div>
            <strong>✿</strong>
            <span>Every artist celebrated</span>
          </div>
        </section>

        {/* Artwork Gallery */}
        <section className="gallery-section" id="gallery">
          <div className="section-heading">
            <div>
              <span className="section-label">
                A WORLD OF IMAGINATION
              </span>

              <h2>
                Little masterpieces, <span>big magic.</span>
              </h2>

              <p>
                Discover the wonderful creations of our young artists.
              </p>
            </div>

            <a href="#gallery" className="view-all">
              Explore gallery ↗
            </a>
          </div>

          <div className="artwork-grid">
            {artworks.map((art) => (
              <article className="artwork-card" key={art.title}>
                <div className={`artwork-image ${art.color}`}>
                  <img src={art.image} alt={art.title} />
                  <span className="category-tag">
                    {art.category}
                  </span>
                </div>

                <div className="artwork-info">
                  <div>
                    <h3>{art.title}</h3>
                    <p>{art.artist}</p>
                  </div>

                  <span className="heart">♡</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Community Section */}
        <section className="community-section" id="community">
          <div className="community-icon">💜</div>

          <span className="section-label">
            MORE THAN JUST ART
          </span>

          <h2>
            Because creativity grows <span>together.</span>
          </h2>

          <p>
            Connect with parents, exchange creative ideas and celebrate
            every little achievement in a caring community.
          </p>

          <Link to="/community"   className="primary-button">
            Join the community ↗
          </Link>
        </section>

        {/* Footer */}
        <section className="footer">
          <Link to="/" className="brand">
            <span className="brand-icon">✿</span>

            <span>
              little<span className="brand-highlight">creators</span>
            </span>
          </Link>

          <p>
            A safe and happy space for little imaginations.
          </p>

          <span>
            © 2026 Little Creators. Made with ♡
          </span>
        </section>

      </main>
    </div>
  );
}


function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/gallery" element={<Gallery />} />

      {/* Admin Login */}
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      {/* Admin Protected Routes */}
      <Route element={<ProtectedRoute allowedRole="admin" />}>
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/artworks"
          element={<AdminArtworks />}
        />

        <Route 
          path="/admin/community" 
          element={<AdminCommunity />} 
        />

      </Route>

      {/* Parent Protected Routes */}
      <Route element={<ProtectedRoute allowedRole="parent" />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/children" element={<Children />} />
        <Route path="/upload-artwork" element={<UploadArtwork />} />
        <Route path="/my-artworks" element={<MyArtworks />} />
        <Route path="/community" element={<Community />} />
      </Route>
    </Routes>
  );
}

export default App;
