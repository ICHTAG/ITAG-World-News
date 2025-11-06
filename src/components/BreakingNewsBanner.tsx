import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './BreakingNewsBanner.css';

const BreakingNewsBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const navigate = useNavigate();

  const breakingNews = {
    id: 999,
    title: "Global Climate Summit Reaches Historic Agreement - 195 Countries Sign Net-Zero Treaty",
    category: "World"
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className="breaking-news-banner"
      onClick={() => navigate(`/article/${breakingNews.id}`)}
    >
      <div className="breaking-news-content">
        <div className="breaking-news-left">
          <div className="breaking-indicator">
            <div className="pulse-dot"></div>
            <span className="breaking-text">BREAKING</span>
          </div>
          <p className="breaking-title">{breakingNews.title}</p>
        </div>
        <div className="breaking-news-right">
          <button
            className="banner-button"
            onClick={(e) => {
              e.stopPropagation();
              setIsMuted(!isMuted);
            }}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
          <button
            className="banner-button"
            onClick={(e) => {
              e.stopPropagation();
              setIsVisible(false);
            }}
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
};

export default BreakingNewsBanner;