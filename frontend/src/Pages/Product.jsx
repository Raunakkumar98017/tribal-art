import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../Context/CartContext';
import './Product.css';

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  // Example placeholder for future cart items
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) {
          throw new Error('Artwork not found or Server Error');
        }
        const data = await res.json();
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="product-page-loader">Loading artifact details...</div>;
  if (error) return <div className="product-page-error">{error}</div>;

  const renderStars = (rating) => {
    return "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));
  };

  const handleAddToCart = () => {
    addToCart(product, qty);
    // Optional: add a tiny visual feedback like a toast
  };

  return (
    <div className="product-page">
      <div className="product-container">
        
        <div className="product-image-section">
          <button className="back-btn" onClick={() => navigate(-1)}>
            &larr; Back to Gallery
          </button>
          <div className="product-main-img">
            <img 
              src={product.image}
              alt={product.name} 
            />
          </div>
        </div>

        <div className="product-details-section">
          <div className="prod-meta">
            <span className="prod-region">{product.region}</span>
            <span className="prod-category">{product.category}</span>
          </div>
          
          <h1 className="prod-title">{product.name}</h1>
          
          <div className="prod-rating">
            <span className="stars">{renderStars(product.rating || 0)}</span>
            <span className="reviews">({product.numReviews || 0} Reviews)</span>
          </div>

          <div className="prod-price-box">
            <span className="current-price">₹{(product.price || 0).toLocaleString()}</span>
            {product.isTrending && <span className="badge-trending">Trending</span>}
            {product.isNewItem && <span className="badge-new">New Arrival</span>}
          </div>

          <p className="prod-description">{product.description}</p>

          <div className="prod-actions">
            <div className="prod-status">
              Status: <span className={product.countInStock > 0 ? "in-stock" : "out-of-stock"}>
                {product.countInStock > 0 ? `In Stock (${product.countInStock} available)` : "Out of Stock"}
              </span>
            </div>

            {product.countInStock > 0 && (
              <div className="qty-selector">
                <label>Quantity</label>
                <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                  {[...Array(product.countInStock).keys()].map(x => (
                    <option key={x + 1} value={x + 1}>{x + 1}</option>
                  ))}
                </select>
              </div>
            )}

            <button 
              className="add-cart-btn" 
              onClick={handleAddToCart}
              disabled={product.countInStock === 0}
            >
              {product.countInStock > 0 ? 'Add to Cart' : 'Sold Out'}
            </button>
          </div>
          
          <div className="prod-authenticity">
            <div className="auth-box">
              <span className="icon">🛡️</span>
              <div>
                <h4>Authentic Origin</h4>
                <p>Sourced directly from native artisans in {product.region}.</p>
              </div>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
};

export default Product;
