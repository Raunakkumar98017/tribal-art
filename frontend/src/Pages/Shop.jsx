import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../Context/CartContext';
import './Shop.css';

const categories = ['All', 'Madhubani', 'Kangra', 'Basholi', 'Aipan', 'Other'];

const renderStars = (rating) => {
  const full = Math.floor(rating);
  return '★'.repeat(full) + (rating % 1 ? '½' : '') + '☆'.repeat(5 - Math.ceil(rating));
};

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [wishlist, setWishlist] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Failed to fetch from backend');
        const data = await res.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]);
  };

  return (
    <div className="shop-page">
      <div className="shop-hero">
        <div className="shop-hero-inner">
          <span className="shop-hero-tag">✦ Handcrafted Just for You</span>
          <h1>Our <span>Shop</span></h1>
          <div className="shop-hero-divider"></div>
          <p>Curated authentic tribal artworks directly from India's most gifted indigenous artisans.</p>
        </div>
      </div>

      <div className="shop-filter-bar">
        <div className="shop-filter-chips">
          {categories.map(cat => (
            <button
              key={cat}
              className={`shop-chip ${activeCategory === cat ? 'active-chip' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="shop-count">{filtered.length} artworks</span>
      </div>

      <div className="shop-body">
        <div className="products-grid">
          {filtered.map(product => (
            <div key={product._id} className="product-card">
              <div className="product-img-wrap">
                <Link to={`/product/${product._id}`}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                </Link>
                {product.isTrending && (
                  <span className={`product-badge ${product.isNewItem ? 'new-badge' : ''}`}>Trending</span>
                )}
                {product.isNewItem && !product.isTrending && (
                  <span className="product-badge new-badge">New</span>
                )}
                <button
                  className="product-wishlist"
                  onClick={() => toggleWishlist(product._id)}
                  title={wishlist.includes(product._id) ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  {wishlist.includes(product._id) ? '❤️' : '🤍'}
                </button>
              </div>
              <div className="product-info">
                <div className="product-state">{product.region}</div>
                <div className="product-rating">
                  <span className="stars">{renderStars(product.rating || 0)}</span>
                  <span className="rating-count">({product.numReviews || 0})</span>
                </div>
                <div className="product-name">
                  <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    {product.name}
                  </Link>
                </div>
                <div className="product-price-row">
                  <div className="product-price">
                    <span className="price-current">₹{(product.price || 0).toLocaleString()}</span>
                    {product.original && <span className="price-original">₹{product.original.toLocaleString()}</span>}
                  </div>
                  <button className="add-to-cart-btn" title="Add to cart" onClick={() => addToCart(product, 1)}>🛒</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
