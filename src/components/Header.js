import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [cartCount, setCartCount] = useState(3);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuActive(!isMenuActive);
  };

  const closeMenu = () => {
    setIsMenuActive(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector('header');
      if (header) {
        if (window.scrollY > 100) {
          header.style.padding = '12px 0';
          header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
        } else {
          header.style.padding = '18px 0';
          header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    closeMenu();
  }, [location]);

  return (
    <header>
      <div className="container header-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          Flowers. <i className="fas fa-spa"></i>
        </Link>
        
        <nav>
          <ul id="nav-menu" className={isMenuActive ? 'active' : ''}>
            <li><Link to="/" onClick={closeMenu}>الرئيسية</Link></li>
            <li><Link to="/categories" onClick={closeMenu}>الصفحات</Link></li>
            <li><Link to="/products" onClick={closeMenu}>المتجر</Link></li>
            <li><Link to="/orders" onClick={closeMenu}>الطلبات</Link></li>
            <li><Link to="/account" onClick={closeMenu}>الحساب</Link></li>
          </ul>
        </nav>
        
        <div className="header-actions">
          <Link to="/" className="cart-icon">
            <i className="fas fa-shopping-cart"></i>
            <span className="cart-count">{cartCount}</span>
          </Link>
          <Link to="/" className="search-icon"><i className="fas fa-search"></i></Link>
          <div className="hamburger" id="hamburger" onClick={toggleMenu}>
            <i className={`fas ${isMenuActive ? 'fa-times' : 'fa-bars'}`}></i>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;