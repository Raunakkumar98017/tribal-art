import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import "./NavbarExtra.css";
import logo from "../Assets/logo.png";
import cart from "../Assets/cart.png";
import { useAuth } from "../../Context/AuthContext";
import { useCart } from "../../Context/CartContext";

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/About" },
    { label: "Shop", path: "/Shop" },
    { label: "Contact", path: "/Contact" },
    { label: "Art of India", path: "/Art of India" },
  ];

  const isActive = (path) => {
    if (path === "/" && (location.pathname === "/" || location.pathname === "/Home")) return true;
    return location.pathname === path;
  };

  const isHomePage = location.pathname === "/" || location.pathname.toLowerCase() === "/home";
  const forceDarkNavbar = !isHomePage;

  return (
    <nav className={`navbar ${scrolled || forceDarkNavbar ? "navbar-scrolled" : ""}`}>
      <Link 
        to="/" 
        className="nav-logo"
        onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }); }}
      >
        <img src={logo} alt="Tribal Art Logo" />
        <p>TRIBAL ART</p>
      </Link>

      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-menu ${menuOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <li key={item.path} className={isActive(item.path) ? "active" : ""}>
            <Link to={item.path} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          </li>
        ))}
        {/* Mobile-only User Controls inside Hamburger */}
        <li className="mobile-user-controls">
          {user ? (
            <div className="nav-user-control">
              <span className="user-greeting">Hi, {user.name.split(' ')[0]}</span>
              {user.isAdmin && (
                <Link to="/admin" className="admin-link" onClick={() => setMenuOpen(false)}>Dashboard</Link>
              )}
              <button 
                onClick={() => { logout(); setMenuOpen(false); }} 
                className="logout-btn"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/Login" onClick={() => setMenuOpen(false)}>
              <button className="login-btn-mobile">Login</button>
            </Link>
          )}
        </li>
      </ul>

      <div className="nav-login-cart">
        {/* Desktop-only User Controls */}
        <div className="desktop-user-controls">
          {user ? (
            <div className="nav-user-control">
              <span className="user-greeting">Hi, {user.name.split(' ')[0]}</span>
              {user.isAdmin && (
                <Link to="/admin" className="admin-link">Dashboard</Link>
              )}
              <button onClick={logout} className="logout-btn">Logout</button>
            </div>
          ) : (
            <Link to="/Login">
              <button>Login</button>
            </Link>
          )}
        </div>

        <div className="cart-container">
          <Link to="/Cart">
            <img src={cart} alt="Cart" />
          </Link>
          {getCartCount() > 0 && <div className="nav-cart-count">{getCartCount()}</div>}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
