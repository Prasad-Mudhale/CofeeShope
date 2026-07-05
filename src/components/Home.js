import React from "react";

function Home({ setView }) {
  return (
    <>
      <header className="hero-section">
        <h1>Welcome to Morning Bliss</h1>
        <p>Experience the finest premium teas and breakfast selections tailored fresh daily.</p>
        <button className="cta-button" onClick={() => setView("menu")}>Explore Menu</button>
      </header>

      {/* --- MISMATCH SIZE VLOG SECTION --- */}
      <section className="vlog-section">
        <div className="section-header">
          <h2>Our Story & Kitchen Vlogs</h2>
          <p>A peek behind the steam—our fields, processes, and culinary journeys.</p>
        </div>
        <div className="mismatch-vlog-grid">
          <div className="vlog-card card-wide">
            <div className="vlog-img-mock field-bg">🌾</div>
            <div className="vlog-meta">
              <span className="vlog-tag">Sourcing</span>
              <h3>Chasing the Perfect Harvest: Organic Leaves</h3>
              <p>Travel with our brew-masters into the high-altitude estates where our signature base is picked before sunrise.</p>
            </div>
          </div>

          <div className="vlog-card card-tall">
            <div className="vlog-img-mock brew-bg">☕</div>
            <div className="vlog-meta">
              <span className="vlog-tag">Tutorial</span>
              <h3>The Art of Steeping</h3>
              <p>Why water temperature density and precise minutes alter flavor notes completely.</p>
            </div>
          </div>

          <div className="vlog-card card-standard">
            <div className="vlog-img-mock cafe-bg">🥐</div>
            <div className="vlog-meta">
              <span className="vlog-tag">Behind the Scenes</span>
              <h3>Baking Craft</h3>
              <p>See how our pastry chefs align warm morning confectioneries with rich teas.</p>
            </div>
          </div>

          <div className="vlog-card card-wide">
            <div className="vlog-img-mock team-bg">✨</div>
            <div className="vlog-meta">
              <span className="vlog-tag">Community</span>
              <h3>Sustainable Sourcing</h3>
              <p>How our zero-plastic packaging model supports regional agricultural fields.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;