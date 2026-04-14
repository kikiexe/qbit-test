import React, { useEffect, useState } from 'react';
import './index.css';

function App() {
  const [products, setProducts] = useState([]);
  const [shopInfo, setShopInfo] = useState({
    name: 'Senja Coffee',
    tagline: 'Crafting Moments, One Sip at a Time',
    description: 'Loading sanctuary...',
    social: {}
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, infoRes] = await Promise.all([
          fetch('http://localhost:3000/api/products'),
          fetch('http://localhost:3000/api/info')
        ]);
        
        const productsData = await productsRes.json();
        const infoData = await infoRes.json();
        
        setProducts(productsData);
        setShopInfo(infoData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a120b', color: '#d5cea3' }}>
        <h2>Loading Senja...</h2>
      </div>
    );
  }

  return (
    <div className="App">
      <nav>
        <div className="container">
          <a href="#" className="logo">SENJA</a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content container">
          <h1>{shopInfo.name}</h1>
          <p>{shopInfo.tagline}</p>
          <a href="#menu" className="cta-button">Explore Our Menu</a>
        </div>
      </section>

      <section id="about" className="container">
        <h2 className="section-title">Our Story</h2>
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
            {shopInfo.description}
          </p>
          <img 
            src="https://images.unsplash.com/photo-1442111556602-41635541f531?auto=format&fit=crop&w=1200&q=80" 
            alt="Cafe Interior" 
            style={{ width: '100%', borderRadius: '15px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
          />
        </div>
      </section>

      <section id="menu" style={{ backgroundColor: '#f9f9f9' }}>
        <div className="container">
          <h2 className="section-title">Coffee & Beyond</h2>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">Rp {product.price.toLocaleString('id-ID')}</span>
                    <button style={{ 
                      padding: '0.5rem 1rem', 
                      backgroundColor: '#1a120b', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}>Order Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Contact Us</h4>
              <p>{shopInfo.address}</p>
              <p>{shopInfo.email}</p>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <ul>
                <li>Instagram: {shopInfo.social.instagram}</li>
                <li>Twitter: {shopInfo.social.twitter}</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Opening Hours</h4>
              <p>Mon - Fri: 08:00 - 22:00</p>
              <p>Sat - Sun: 09:00 - 23:00</p>
            </div>
          </div>
          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', fontSize: '0.8rem', opacity: '0.6' }}>
            &copy; 2024 Senja Coffee. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
