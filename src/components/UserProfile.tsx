import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNews } from '../context/NewsContext';
import './UserProfile.css';

const UserProfile: React.FC = () => {
  const { user } = useAuth();
  const { bookmarks, latestStories } = useNews();
  const navigate = useNavigate();

  const bookmarkedArticles = latestStories.filter(article => bookmarks.includes(article.id));
  const readingStats = {
    articlesRead: 42,
    readingStreak: 7,
    weeklyGoal: 35,
    favoriteCategory: 'Technology'
  };

  if (!user) {
    return (
      <div className="profile-not-signed-in">
        <h1>Please Sign In</h1>
        <p>You need to be signed in to view your profile.</p>
        <button className="home-button" onClick={() => navigate('/')}>
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="user-profile">
      <div className="profile-header">
        <div>
          <h1>Your Profile</h1>
          <p className="welcome-message">Welcome back, {user.name}!</p>
        </div>
        <button 
          className="settings-button"
          onClick={() => navigate('/settings')}
        >
          ⚙️ Settings
        </button>
      </div>

      <div className="profile-grid">
        <div className="profile-card">
          <h2 className="card-title">📊 Reading Statistics</h2>
          <div className="stats-content">
            <div className="stat-row">
              <span className="stat-label">Articles Read</span>
              <span className="stat-value">{readingStats.articlesRead}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Reading Streak</span>
              <span className="stat-value">{readingStats.readingStreak} days</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Favorite Category</span>
              <span className="stat-category">{readingStats.favoriteCategory}</span>
            </div>
            <div className="progress-section">
              <div className="progress-header">
                <span>Weekly Goal</span>
                <span>{readingStats.articlesRead}/{readingStats.weeklyGoal}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${(readingStats.articlesRead / readingStats.weeklyGoal) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-card">
          <h2 className="card-title">🏆 Achievements</h2>
          <div className="achievements-content">
            <div className="achievement-item">
              <div className="achievement-icon">🔖</div>
              <div className="achievement-info">
                <p className="achievement-title">First Save</p>
                <p className="achievement-desc">Save your first article</p>
              </div>
            </div>
            <div className="achievement-item">
              <div className="achievement-icon">📅</div>
              <div className="achievement-info">
                <p className="achievement-title">Weekly Reader</p>
                <p className="achievement-desc">Read for 7 consecutive days</p>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-card bookmarks-section">
          <h2 className="card-title">
            🔖 Saved Articles ({bookmarkedArticles.length})
          </h2>
          <p className="card-subtitle">Articles you've bookmarked for later reading</p>
          
          <div className="bookmarks-content">
            {bookmarkedArticles.length > 0 ? (
              <div className="bookmarks-list">
                {bookmarkedArticles.map(article => (
                  <div
                    key={article.id}
                    className="bookmark-item"
                    onClick={() => navigate(`/article/${article.id}`)}
                  >
                    <div className="bookmark-info">
                      <h3 className="bookmark-title">{article.title}</h3>
                      <div className="bookmark-meta">
                        <span>{article.category}</span>
                        <span>{article.readTime}</span>
                        <span className="bookmark-views">
                          👁️ {article.views}
                        </span>
                      </div>
                    </div>
                    <span className="saved-badge">Saved</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-bookmarks">
                <div className="empty-icon">🔖</div>
                <p>No bookmarked articles yet.</p>
                <button 
                  className="browse-button"
                  onClick={() => navigate('/')}
                >
                  Browse Articles
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;