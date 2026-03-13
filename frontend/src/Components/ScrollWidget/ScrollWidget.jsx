import React, { useState, useEffect } from 'react';
import './ScrollWidget.css';

const ScrollWidget = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      
      setScrollProgress(progress);
      setVisible(scrollTop > 200);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    if (scrollProgress > 95) {
      // If near bottom, scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Otherwise scroll down a page height
      window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
    }
  };

  const isAtBottom = scrollProgress > 95;
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <button 
      className={`v3-scroll-widget ${visible ? 'v3-widget-visible' : ''}`}
      onClick={handleClick}
      aria-label="Scroll control"
    >
      <svg className="v3-progress-ring" width="56" height="56">
        <circle
          className="v3-ring-bg"
          stroke="rgba(212, 175, 55, 0.15)"
          strokeWidth="3"
          fill="transparent"
          r={radius}
          cx="28"
          cy="28"
        />
        <circle
          className="v3-ring-progress"
          stroke="#D4AF37"
          strokeWidth="3"
          fill="transparent"
          r={radius}
          cx="28"
          cy="28"
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: strokeDashoffset
          }}
        />
      </svg>
      <div className="v3-widget-icon">
        {isAtBottom ? (
          <span className="v3-icon-arrow">↑</span>
        ) : (
          <span className="v3-icon-arrow">↓</span>
        )}
      </div>
    </button>
  );
};

export default ScrollWidget;
