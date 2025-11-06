import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import { useAuth } from '../context/AuthContext';
import './ArticleDetail.css';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { latestStories, bookmarks, toggleBookmark } = useNews();
  const { user } = useAuth();

  const article = latestStories.find(a => a.id === parseInt(id || '0')) || 
                  latestStories[0];

  const relatedArticles = latestStories
    .filter(a => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  const handleBookmark = () => {
    if (!user) {
      alert('Please sign in to bookmark articles');
      return;
    }
    toggleBookmark(article.id);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.excerpt,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (!article) {
    return (
      <div className="article-not-found">
        <h1>Article Not Found</h1>
        <button className="back-button" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="article-detail">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to News
      </button>

      <div className="article-header">
        <div className="article-badges">
          <span className="category-badge">{article.category}</span>
          <span className="featured-badge">Featured</span>
        </div>
        
        <h1 className="article-title">{article.title}</h1>
        
        <div className="article-meta">
          <div className="meta-item">
            <span className="meta-icon">👤</span>
            <span>ITAG News Desk</span>
          </div>
          <div className="meta-item">
            <span className="meta-icon">📅</span>
            <span>December 12, 2024</span>
          </div>
          <div className="meta-item">
            <span className="meta-icon">👁️</span>
            <span>{article.views} views</span>
          </div>
        </div>

        <div className="article-actions">
          <button
            className="action-button"
            onClick={handleBookmark}
            disabled={!user}
          >
            <span className={`bookmark-icon ${bookmarks.includes(article.id) ? 'bookmarked' : ''}`}>
              {bookmarks.includes(article.id) ? '🔖' : '📑'}
            </span>
            {bookmarks.includes(article.id) ? 'Saved' : 'Save'}
          </button>
          <button className="action-button" onClick={handleShare}>
            <span className="share-icon">📤</span>
            Share
          </button>
        </div>
      </div>

      <div className="article-content">
        <p className="article-lead">{article.excerpt}</p>
        
        <div className="key-points">
          <h3>Key Points</h3>
          <ul>
            <li>Historic agreement signed by 195 countries</li>
            <li>Net-zero emissions target set for 2050</li>
            <li>Major funding allocated for green technology</li>
            <li>Annual progress reviews established</li>
          </ul>
        </div>

        <p>
          In a landmark decision that could shape the future of global climate policy, world leaders from 195 nations have come together to sign the most comprehensive climate agreement in history. The treaty, signed after two weeks of intense negotiations, commits all signatory countries to achieve net-zero carbon emissions by 2050.
        </p>

        <p>
          The agreement represents a significant breakthrough in international climate diplomacy, with developed nations pledging $100 billion annually to support developing countries in their transition to clean energy. This funding will be used to develop renewable energy infrastructure, support climate adaptation measures, and facilitate technology transfer.
        </p>

        <h2>Implementation Timeline</h2>
        <p>
          The implementation will occur in phases, with interim targets set for 2030 and 2040. Each country will develop its own pathway to net-zero, taking into account its unique economic circumstances and energy infrastructure. Annual progress reviews will ensure accountability and allow for course corrections as needed.
        </p>

        <p>
          Environmental groups have hailed the agreement as a "turning point" in the fight against climate change, while industry leaders have emphasized the importance of public-private partnerships in achieving these ambitious goals. The success of this agreement will depend on sustained political will and continued technological innovation in renewable energy and carbon capture.
        </p>
      </div>

      {relatedArticles.length > 0 && (
        <div className="related-articles">
          <h2>Related Articles</h2>
          <div className="related-grid">
            {relatedArticles.map(relatedArticle => (
              <div 
                key={relatedArticle.id} 
                className="related-card"
                onClick={() => navigate(`/article/${relatedArticle.id}`)}
              >
                <span className="related-category">{relatedArticle.category}</span>
                <h3 className="related-title">{relatedArticle.title}</h3>
                <p className="related-time">{relatedArticle.readTime}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ArticleDetail;