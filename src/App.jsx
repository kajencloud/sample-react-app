import './App.css'

function App() {
  return (
    <div className="container">
      <div className="hero-card floating">
        <h1>Welcome to Kajen</h1>
        <p className="subtitle">The future of fancy React 19 Apps</p>

        <a href="https://kajen.eu" className="cta-button" target="_blank" rel="noopener noreferrer">
          Deploy on Kajen
        </a>

        <div className="features">
          <div className="feature-item">
            <span className="feature-icon">⚛️</span>
            <span>React 19</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">⚡</span>
            <span>Vite</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🎨</span>
            <span>Modern CSS</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
