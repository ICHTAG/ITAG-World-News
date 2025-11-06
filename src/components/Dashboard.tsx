import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import { useAuth } from '../context/AuthContext';
import BreakingNewsBanner from './BreakingNewsBanner';
import CategoryBar from './CategoryBar';
import SourceSelector from './SourceSelector';
import CountryFilter from './CountryFilter';
import NewsCard from './NewsCard';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { featuredStory, trendingStories, latestStories, bookmarks, toggleBookmark } = useNews();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('latest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const currentCategory = searchParams.get('category') || 'all';

  const handleArticleClick = (articleId: number) => {
    navigate(`/article/${articleId}`);
  };

  const handleBookmarkClick = (e: React.MouseEvent, articleId: number) => {
    e.stopPropagation();
    if (!user) return;
    toggleBookmark(articleId);
  };

  const handleShareClick = (e: React.MouseEvent, article: any) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: `${window.location.origin}/article/${article.id}`,
      });
    } else {
      navigator.clipboard.writeText(`${window.location.origin}/article/${article.id}`);
      alert('Link copied to clipboard!');
    }
  };

  const filteredArticles = {
    latest: latestStories.filter(article => 
      currentCategory === 'all' || article.category.toLowerCase() === currentCategory
    ),
    trending: latestStories
      .sort((a, b) => parseInt(b.views.replace(/,/g, '')) - parseInt(a.views.replace(/,/g, '')))
      .slice(0, 6),
    bookmarks: latestStories.filter(article => bookmarks.includes(article.id))
  };

  const readingStats = {
    articlesToday: 12,
    readingStreak: 7,
    weeklyTotal: 42,
    readingTime: '28 min'
  };

  return (
    <div className="dashboard">
      <BreakingNewsBanner />
      
      {/* Quick Stats Bar */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-icon">📊</span>
          <div>
            <span className="stat-value">{readingStats.articlesToday}</span>
            <span className="stat-label">Today</span>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">🔥</span>
          <div>
            <span className="stat-value">{readingStats.readingStreak}</span>
            <span className="stat-label">Day Streak</span>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">⏱️</span>
          <div>
            <span className="stat-value">{readingStats.readingTime}</span>
            <span className="stat-label">Reading</span>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">📚</span>
          <div>
            <span className="stat-value">{readingStats.weeklyTotal}</span>
            <span className="stat-label">This Week</span>
          </div>
        </div>
      </div>

      <div className="dashboard-container">
        {/* Left Sidebar - Filters */}
        <div className="sidebar-left">
          <div className="filter-section">
            <h3 className="filter-title">📰 News Filters</h3>
            <SourceSelector />
            <CountryFilter />
            <CategoryBar />
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3 className="filter-title">⚡ Quick Actions</h3>
            <button className="action-btn" onClick={() => navigate('/video')}>
              <span className="action-icon">🎥</span>
              Video Hub
            </button>
            <button className="action-btn" onClick={() => navigate('/profile')}>
              <span className="action-icon">👤</span>
              My Profile
            </button>
            <button className="action-btn" onClick={() => setActiveTab('bookmarks')}>
              <span className="action-icon">🔖</span>
              Bookmarks ({bookmarks.length})
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Featured Story */}
          <div 
            className="featured-story-card"
            onClick={() => handleArticleClick(featuredStory.id)}
          >
            <div className="featured-content">
              <div className="featured-badges">
                <span className="breaking-badge">BREAKING</span>
                <span className="category-badge">{featuredStory.category}</span>
              </div>
              <h1 className="featured-title">{featuredStory.title}</h1>
              <p className="featured-excerpt">{featuredStory.excerpt}</p>
              <div className="featured-meta">
                <div className="meta-info">
                  <span>{featuredStory.readTime}</span>
                  <span className="views">👁️ {featuredStory.views}</span>
                </div>
                <div className="featured-actions">
                  <button 
                    className="action-button" 
                    onClick={(e) => handleBookmarkClick(e, featuredStory.id)}
                  >
                    <span className={`bookmark-icon ${bookmarks.includes(featuredStory.id) ? 'bookmarked' : ''}`}>
                      {bookmarks.includes(featuredStory.id) ? '🔖' : '📑'}
                    </span>
                  </button>
                  <button 
                    className="action-button" 
                    onClick={(e) => handleShareClick(e, featuredStory)}
                  >
                    <span className="share-icon">📤</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Content Controls */}
          <div className="content-controls">
            <div className="tabs-header">
              <button 
                className={`tab-button ${activeTab === 'latest' ? 'active' : ''}`}
                onClick={() => setActiveTab('latest')}
              >
                Latest News
              </button>
              <button 
                className={`tab-button ${activeTab === 'trending' ? 'active' : ''}`}
                onClick={() => setActiveTab('trending')}
              >
                Trending
              </button>
              <button 
                className={`tab-button ${activeTab === 'bookmarks' ? 'active' : ''}`}
                onClick={() => setActiveTab('bookmarks')}
              >
                My Bookmarks
              </button>
            </div>
            
            <div className="view-controls">
              <button 
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                ⏹️ Grid
              </button>
              <button 
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                📋 List
              </button>
            </div>
          </div>

          {/* Articles Grid/List */}
          <div className={`articles-container ${viewMode}`}>
            {filteredArticles[activeTab as keyof typeof filteredArticles].map(article => (
              <NewsCard 
                key={article.id} 
                article={article} 
                viewMode={viewMode}
                onArticleClick={handleArticleClick}
                onBookmarkClick={handleBookmarkClick}
                onShareClick={handleShareClick}
              />
            ))}
            
            {activeTab === 'bookmarks' && filteredArticles.bookmarks.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">🔖</div>
                <h3>No bookmarks yet</h3>
                <p>Start saving articles to see them here</p>
                <button 
                  className="browse-btn"
                  onClick={() => setActiveTab('latest')}
                >
                  Browse Articles
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="sidebar-right">
          {/* Trending Now */}
          <div className="sidebar-card">
            <div className="card-header">
              <h3 className="sidebar-title">🔥 Trending Now</h3>
              <span className="see-all" onClick={() => setActiveTab('trending')}>See all</span>
            </div>
            <div className="trending-list">
              {trendingStories.map((story, index) => (
                <div 
                  key={story.id} 
                  className="trending-item"
                  onClick={() => handleArticleClick(story.id)}
                >
                  <span className="trending-rank">{index + 1}</span>
                  <div className="trending-content">
                    <p className="trending-title">{story.title}</p>
                    <p className="trending-views">{story.views} views</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Updates */}
          <div className="sidebar-card">
            <div className="card-header">
              <h3 className="sidebar-title">📡 Live Updates</h3>
              <span className="live-indicator">● LIVE</span>
            </div>
            <div className="live-updates">
              <div className="update-item">
                <span className="update-time">2 min ago</span>
                <p className="update-text">Climate summit enters final negotiations</p>
              </div>
              <div className="update-item">
                <span className="update-time">5 min ago</span>
                <p className="update-text">Market indices show positive momentum</p>
              </div>
              <div className="update-item">
                <span className="update-time">8 min ago</span>
                <p className="update-text">Tech conference announces new partnerships</p>
              </div>
            </div>
          </div>

          {/* Daily Briefing */}
          <div className="sidebar-card briefing-card">
            <h3 className="sidebar-title">📰 Daily Briefing</h3>
            <p className="briefing-text">
              Get personalized news digest delivered to your inbox every morning
            </p>
            <div className="briefing-form">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="email-input"
              />
              <button className="subscribe-btn">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;