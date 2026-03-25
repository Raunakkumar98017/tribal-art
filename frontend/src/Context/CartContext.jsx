import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    // Load initial cart from localStorage
    const saved = localStorage.getItem('tribal_art_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    // Save cart to localeStorage whenever it changes
    localStorage.setItem('tribal_art_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, qty = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item._id === product._id);
      if (existing) {
        return prev.map(item => 
          item._id === product._id 
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item._id !== id));
  };

  const updateQty = (id, curQty) => {
    if (curQty < 1) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev => prev.map(item =>
      item._id === id ? { ...item, qty: curQty } : item
    ));
  };
  
  const clearCart = () => setCartItems([]);

  const getCartCount = () => {
    return cartItems.reduce((acc, item) => acc + item.qty, 0);
  };
  
  const getCartTotal = () => {
    return cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    getCartCount,
    getCartTotal
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
