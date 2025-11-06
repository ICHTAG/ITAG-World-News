import React from 'react';
import { useNews } from '../context/NewsContext';
import { useAuth } from '../context/AuthContext';
import './NewsCard.css';

interface Article {
  id: number;
  title: string;
  category: string;
  readTime: string;
  views: string;
  excerpt: string;
  source?: string;
}

interface NewsCardProps {
  article: Article;
  viewMode: 'grid' | 'list';
  onArticleClick: (articleId: number) => void;
  onBookmarkClick: (e: React.MouseEvent, articleId: number) => void;
  onShareClick: (e: React.MouseEvent, article: Article) => void;
}

const NewsCard: React.FC<NewsCardProps> = ({ 
  article, 
  viewMode,
  onArticleClick, 
  onBookmarkClick, 
  onShareClick 
}) => {
  const { bookmarks } = useNews();
  const { user } = useAuth();
  const isBookmarked = bookmarks.includes(article.id);

  return (
    <div 
      className={`news-card ${viewMode}`}
      onClick={() => onArticleClick(article.id)}
    >
      {viewMode === 'grid' && (
        <div className="card-image">
          <div className="image-placeholder">
            <span className="image-icon">📰</span>
          </div>
        </div>
      )}
      
      <div className="card-content">
        <div className="card-header">
          <span className="category-badge">{article.category}</span>
          <div className="card-actions">
            <button 
              className="card-action-button" 
              onClick={(e) => onBookmarkClick(e, article.id)}
              disabled={!user}
            >
              <span className={`bookmark-icon ${isBookmarked ? 'bookmarked' : ''}`}>
                {isBookmarked ? '🔖' : '📑'}
              </span>
            </button>
            <button 
              className="card-action-button" 
              onClick={(e) => onShareClick(e, article)}
            >
              <span className="share-icon">📤</span>
            </button>
          </div>
        </div>
        
        <h3 className="card-title">{article.title}</h3>
        <p className="card-excerpt">{article.excerpt}</p>
        
        <div className="card-meta">
          <span>{article.readTime}</span>
          <span className="views">
            <span className="eye-icon">👁️</span>
            {article.views}
          </span>
          {article.source && (
            <span className="source">{article.source}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;