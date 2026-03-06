import { useState } from 'react'
import {
  Search,
  Home,
  LayoutGrid,
  TrendingUp,
  Plus,
  Shuffle,
  Play,
  Info,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Download,
  Heart,
  Star
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const moviesNew = [
    { id: 1, title: 'The Mother', image: 'https://image.tmdb.org/t/p/w500/vnRthwwvS3oqp9IphZpYpDYBMJI.jpg' },
    { id: 2, title: 'Extraction 2', image: 'https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg' },
    { id: 3, title: 'John Wick 4', image: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7LsyBGSME3F6.jpg' },
    { id: 4, title: 'Guardians Vol.3', image: 'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg' },
    { id: 5, title: 'Spider-Verse', image: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy7Of61Lnj5Xj704m8.jpg' },
    { id: 6, title: 'Fast X', image: 'https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg' },
    { id: 7, title: 'Oppenheimer', image: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg' },
    { id: 8, title: 'The Flash', image: 'https://image.tmdb.org/t/p/w500/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg' },
  ]

  const moviesTrending = [
    { id: 11, title: 'Pathaan', image: 'https://image.tmdb.org/t/p/w500/fzIoAFU4pJkPbhKWYeo0CFoSTHT.jpg' },
    { id: 12, title: 'Peaky Blinders', image: 'https://image.tmdb.org/t/p/w500/pE8DScxgpMRCiJ9kohRgiVOmEf5.jpg' },
    { id: 13, title: 'Wednesday', image: 'https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg' },
    { id: 14, title: 'The Witcher', image: 'https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg' },
    { id: 15, title: 'Stranger Things', image: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg' },
    { id: 16, title: 'The Gray Man', image: 'https://image.tmdb.org/t/p/w500/8cXbitsS6dWQ5gfMTZdorpAAzEH.jpg' },
    { id: 17, title: 'Barbie', image: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg' },
    { id: 18, title: 'Mission Impossible', image: 'https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg' },
  ]

  const moviesPopular = [
    { id: 21, title: 'Dune Part 2', image: 'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nez7S.jpg' },
    { id: 22, title: 'Inception', image: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' },
    { id: 23, title: 'Interstellar', image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' },
    { id: 24, title: 'The Batman', image: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg' },
    { id: 25, title: 'Avatar 2', image: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg' },
    { id: 26, title: 'Top Gun Maverick', image: 'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DG35V4k.jpg' },
    { id: 27, title: 'Everything Everywhere', image: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb6.jpg' },
    { id: 28, title: 'Black Panther 2', image: 'https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg' },
  ]

  const scrollRow = (rowId, direction) => {
    const row = document.getElementById(rowId)
    if (row) {
      const scrollAmount = direction === 'left' ? -600 : 600
      row.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <div className="app-container">
      {/* Mobile Header */}
      <header className="mobile-header">
        <button className="menu-toggle" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <div className="mobile-logo">
          <span className="logo-text">M</span>
          <span className="logo-sub">MoviessFun</span>
        </div>
        <button className="header-search-btn">
          <Search size={22} />
        </button>
      </header>

      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}

      {/* Sidebar */}
      <nav className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-container">
            <span className="netflix-logo">M</span>
          </div>
          <button className="sidebar-close" onClick={toggleSidebar}>
            <X size={24} />
          </button>
        </div>
        <div className="sidebar-icons">
          <div className={`sidebar-icon ${activeTab === 'search' ? 'active' : ''}`} onClick={() => { setActiveTab('search'); setSidebarOpen(false) }}>
            <Search size={22} />
            <span className="sidebar-label">Search</span>
          </div>
          <div className={`sidebar-icon ${activeTab === 'home' ? 'active' : ''}`} onClick={() => { setActiveTab('home'); setSidebarOpen(false) }}>
            <Home size={22} />
            <span className="sidebar-label">Home</span>
          </div>
          <div className={`sidebar-icon ${activeTab === 'categories' ? 'active' : ''}`} onClick={() => { setActiveTab('categories'); setSidebarOpen(false) }}>
            <LayoutGrid size={22} />
            <span className="sidebar-label">Categories</span>
          </div>
          <div className={`sidebar-icon ${activeTab === 'trending' ? 'active' : ''}`} onClick={() => { setActiveTab('trending'); setSidebarOpen(false) }}>
            <TrendingUp size={22} />
            <span className="sidebar-label">Trending</span>
          </div>
          <div className={`sidebar-icon ${activeTab === 'watchlist' ? 'active' : ''}`} onClick={() => { setActiveTab('watchlist'); setSidebarOpen(false) }}>
            <Heart size={22} />
            <span className="sidebar-label">Favourites</span>
          </div>
          <div className={`sidebar-icon ${activeTab === 'downloads' ? 'active' : ''}`} onClick={() => { setActiveTab('downloads'); setSidebarOpen(false) }}>
            <Download size={22} />
            <span className="sidebar-label">Downloads</span>
          </div>
        </div>
      </nav>

      {/* Bottom Navigation for Mobile */}
      <nav className="bottom-nav">
        <div className={`bottom-nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
          <Home size={20} />
          <span>Home</span>
        </div>
        <div className={`bottom-nav-item ${activeTab === 'search' ? 'active' : ''}`} onClick={() => setActiveTab('search')}>
          <Search size={20} />
          <span>Search</span>
        </div>
        <div className={`bottom-nav-item ${activeTab === 'trending' ? 'active' : ''}`} onClick={() => setActiveTab('trending')}>
          <TrendingUp size={20} />
          <span>Trending</span>
        </div>
        <div className={`bottom-nav-item ${activeTab === 'downloads' ? 'active' : ''}`} onClick={() => setActiveTab('downloads')}>
          <Download size={20} />
          <span>Downloads</span>
        </div>
        <div className={`bottom-nav-item ${activeTab === 'categories' ? 'active' : ''}`} onClick={() => setActiveTab('categories')}>
          <LayoutGrid size={20} />
          <span>Categories</span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'home' || activeTab === 'trending' || activeTab === 'watchlist' || activeTab === 'downloads' ? (
          <>
            {/* Hero Section */}
            <section
              className="hero-section"
              style={{ backgroundImage: `url('https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg')` }}
            >
              <div className="hero-overlay"></div>
              <div className="hero-content">
                <div className="hero-badge">
                  <span className="netflix-logo" style={{ fontSize: '2rem' }}>M</span>
                  <span className="series-text">Movie</span>
                </div>
                <h1 className="hero-title">Inter<br /><span className="title-accent">stellar</span></h1>
                <p className="hero-subtitle">2014  •  SCI-FI / ADVENTURE</p>

                <div className="hero-info">
                  <div className="imdb-rating">
                    <span style={{ fontWeight: 900, fontSize: '0.75rem' }}>IMDb</span>
                    <span>8.7/10</span>
                  </div>
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < 4 ? '#f5c518' : 'none'} color="#f5c518" />
                    ))}
                  </div>
                  <span className="streams-count">1.5B+ Streams</span>
                </div>

                <div className="hero-actions">
                  <button className="btn btn-primary" id="play-btn">
                    <Play size={20} fill="currentColor" />
                    Play
                  </button>
                  <button className="btn btn-secondary" id="trailer-btn">
                    <Info size={20} />
                    Watch Trailer
                  </button>
                </div>
              </div>
            </section>

            {/* Movie Rows */}
            <section className="movie-rows">
              {/* New This Week */}
              <div className="movie-row">
                <div className="row-header">
                  <h2 className="row-title">New this week</h2>
                  <a href="#" className="see-all">See All <ChevronRight size={16} /></a>
                </div>
                <div className="movie-list-wrapper">
                  <button className="scroll-btn scroll-left" onClick={() => scrollRow('new-row', 'left')}>
                    <ChevronLeft size={24} />
                  </button>
                  <div className="movie-list" id="new-row">
                    {moviesNew.map(movie => (
                      <div key={movie.id} className="movie-card">
                        <img src={movie.image} alt={movie.title} loading="lazy" />
                        <div className="movie-card-overlay">
                          <span className="movie-card-title">{movie.title}</span>
                          <div className="movie-card-actions">
                            <button className="card-btn"><Play size={14} fill="white" /></button>
                            <button className="card-btn"><Download size={14} /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="scroll-btn scroll-right" onClick={() => scrollRow('new-row', 'right')}>
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>

              {/* Trending Now */}
              <div className="movie-row">
                <div className="row-header">
                  <h2 className="row-title">Trending Now 🔥</h2>
                  <a href="#" className="see-all">See All <ChevronRight size={16} /></a>
                </div>
                <div className="movie-list-wrapper">
                  <button className="scroll-btn scroll-left" onClick={() => scrollRow('trend-row', 'left')}>
                    <ChevronLeft size={24} />
                  </button>
                  <div className="movie-list" id="trend-row">
                    {moviesTrending.map(movie => (
                      <div key={movie.id} className="movie-card">
                        <img src={movie.image} alt={movie.title} loading="lazy" />
                        <div className="movie-card-overlay">
                          <span className="movie-card-title">{movie.title}</span>
                          <div className="movie-card-actions">
                            <button className="card-btn"><Play size={14} fill="white" /></button>
                            <button className="card-btn"><Download size={14} /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="scroll-btn scroll-right" onClick={() => scrollRow('trend-row', 'right')}>
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>

              {/* Popular All Time */}
              <div className="movie-row">
                <div className="row-header">
                  <h2 className="row-title">Popular All Time</h2>
                  <a href="#" className="see-all">See All <ChevronRight size={16} /></a>
                </div>
                <div className="movie-list-wrapper">
                  <button className="scroll-btn scroll-left" onClick={() => scrollRow('popular-row', 'left')}>
                    <ChevronLeft size={24} />
                  </button>
                  <div className="movie-list" id="popular-row">
                    {moviesPopular.map(movie => (
                      <div key={movie.id} className="movie-card">
                        <img src={movie.image} alt={movie.title} loading="lazy" />
                        <div className="movie-card-overlay">
                          <span className="movie-card-title">{movie.title}</span>
                          <div className="movie-card-actions">
                            <button className="card-btn"><Play size={14} fill="white" /></button>
                            <button className="card-btn"><Download size={14} /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="scroll-btn scroll-right" onClick={() => scrollRow('popular-row', 'right')}>
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>
            </section>
          </>
        ) : activeTab === 'categories' ? (
          <div className="categories-page">
            <h1 className="page-title">Explore Categories</h1>
            <div className="categories-grid">
              <div className="category-card" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/9d/91/36/9d91365d2c9608fe751e67b42ddc9898.jpg')" }}>
                <div className="category-overlay">
                  <h2>Hollywood</h2>
                  <p>International Blockbusters</p>
                </div>
              </div>
              <div className="category-card" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/92/9c/49/929c49dae1a29fb7217397b16fde1a30.jpg')" }}>
                <div className="category-overlay">
                  <h2>Indian Movies</h2>
                  <p>Bollywood & More</p>
                </div>
              </div>
              <div className="category-card" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/c0/e4/94/c0e4949eb1be2060db7a4b46282a6023.jpg')" }}>
                <div className="category-overlay">
                  <h2>Anime</h2>
                  <p>Top Rated Series</p>
                </div>
              </div>
              <div className="category-card" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/81/6b/b2/816bb20c1816bbadd35e583bc44b9cf4.jpg')" }}>
                <div className="category-overlay">
                  <h2>Cartoons</h2>
                  <p>For All Ages</p>
                </div>
              </div>
              <div className="category-card" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/7d/33/7a/7d337a487c1a396c5b26e5e978b3b6dc.jpg')" }}>
                <div className="category-overlay">
                  <h2>Erotic</h2>
                  <p>Adult Content</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="placeholder-page">
            <h1>Coming Soon</h1>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
