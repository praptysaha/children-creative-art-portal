
import './App.css'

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
]

function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">✿</span>
          <span>little<span className="brand-highlight">creators</span></span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#gallery">Art Gallery</a>
          <a href="#categories">Explore</a>
          <a href="#community">Community</a>
        </div>

        <div className="nav-actions">
          <a href="#login" className="login-link">Log in</a>
          <a href="#login" className="nav-button">Join our community ↗</a>
        </div>
      </nav>

      <main>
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
              <a href="#community" className="secondary-button">
                Discover our community
              </a>
            </div>

            <div className="hero-trust">
              <div className="avatar-stack">
                <span>👩🏻</span>
                <span>👨🏽</span>
                <span>👩🏾</span>
              </div>
              <p><strong>A community that cares</strong><br />Growing together, creating together.</p>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-circle"></div>
            <div className="floating-note note-one">✦ Dream big!</div>
            <div className="floating-note note-two">♡ Keep creating</div>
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

        <section className="stats">
          <div><strong>100%</strong><span>Creativity encouraged</span></div>
          <div><strong>♡</strong><span>Positive community</span></div>
          <div><strong>✿</strong><span>Every artist celebrated</span></div>
        </section>

        <section className="gallery-section" id="gallery">
          <div className="section-heading">
            <div>
              <span className="section-label">A WORLD OF IMAGINATION</span>
              <h2>Little masterpieces, <span>big magic.</span></h2>
              <p>Discover the wonderful creations of our young artists.</p>
            </div>
            <a href="#gallery" className="view-all">Explore gallery ↗</a>
          </div>

          <div className="artwork-grid">
            {artworks.map((art, index) => (
              <article className="artwork-card" key={art.title}>
                <div className={`artwork-image ${art.color}`}>
                  <img src={art.image} alt={art.title} />
                  <span className="category-tag">{art.category}</span>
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

        <section className="community-section" id="community">
          <div className="community-icon">💜</div>
          <span className="section-label">MORE THAN JUST ART</span>
          <h2>Because creativity grows <span>together.</span></h2>
          <p>
            Connect with parents, exchange creative ideas and celebrate
            every little achievement in a caring community.
          </p>
          <a href="#login" className="primary-button">Join the community ↗</a>
        </section>

        <section className="footer" id="login">
          <a href="#" className="brand">
            <span className="brand-icon">✿</span>
            <span>little<span className="brand-highlight">creators</span></span>
          </a>
          <p>A safe and happy space for little imaginations.</p>
          <span>© 2026 Little Creators. Made with ♡</span>
        </section>
      </main>
    </div>
  )
}

export default App
