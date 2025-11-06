import React from 'react';
import './AnimatedLogo.css';

const AnimatedLogo: React.FC = () => {
  return (
    <div className="animated-logo">
      <div className="logo-icon">🌐</div>
      <div className="logo-text">
        <span className="logo-main">ITAG</span>
        <span className="logo-sub">World News</span>
      </div>
    </div>
  );
};

export default AnimatedLogo;