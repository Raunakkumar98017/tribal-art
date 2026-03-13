import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../Context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, getCartTotal, clearCart } = useCart();

  const handleCheckout = () => {
    alert("Proceeding to Checkout! (Integration Pending)");
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <div className="empty-cart-msg">
          <h2>Your Collection is Empty</h2>
          <p>You haven't added any artworks to your cart yet.</p>
          <Link to="/Shop" className="btn-primary">Browse Gallery</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        
        <div className="cart-header">
          <h1>Your <em>Cart</em></h1>
          <span className="cart-count">{cartItems.length} items</span>
        </div>

        <div className="cart-content">
          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item._id} className="cart-item">
                <div className="cart-item-img">
                  <img src={item.image} alt={item.name} />
                </div>
                
                <div className="cart-item-details">
                  <span className="cart-item-tag">{item.category}</span>
                  <h3><Link to={`/product/${item._id}`}>{item.name}</Link></h3>
                  <p className="cart-item-region">{item.region}</p>
                </div>

                <div className="cart-item-qty">
                  <button onClick={() => updateQty(item._id, item.qty - 1)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item._id, item.qty + 1)} disabled={item.qty >= item.countInStock}>+</button>
                </div>

                <div className="cart-item-price">
                  ₹{(item.price * item.qty).toLocaleString()}
                </div>

                <button className="cart-remove-btn" onClick={() => removeFromCart(item._id)} title="Remove Item">
                  &times;
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{getCartTotal().toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{getCartTotal().toLocaleString()}</span>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>
              Secure Checkout
            </button>
            <button className="clear-cart-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;
