import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import './SearchModal.css';

const SearchModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { latestStories } = useNews();

  const recentSearches = ['Climate', 'Technology', 'Sports', 'Politics'];
  const popularSearches = ['Breaking News', 'World Events', 'Business', 'Health'];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
      setIsOpen(false);
      setSearchQuery('');
    }
  };

  const handleQuickSearch = (query: string) => {
    navigate(`/?search=${encodeURIComponent(query)}`);
    setIsOpen(false);
    setSearchQuery('');
  };

  const filteredResults = latestStories.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <button 
        className="search-button"
        onClick={() => setIsOpen(true)}
      >
        🔍
      </button>

      {isOpen && (
        <div className="search-modal-overlay">
          <div className="search-modal">
            <div className="search-header">
              <form onSubmit={handleSearch} className="search-form">
                <div className="search-input-container">
                  <span className="search-icon">🔍</span>
                  <input
                    type="text"
                    placeholder="Search for news, topics, or sources..."
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                  />
                </div>
              </form>
            </div>

            <div className="search-results">
              {searchQuery ? (
                <div className="results-section">
                  <h3 className="results-title">Search Results</h3>
                  {filteredResults.length > 0 ? (
                    <div className="results-list">
                      {filteredResults.map(article => (
                        <div
                          key={article.id}
                          className="result-item"
                          onClick={() => {
                            navigate(`/article/${article.id}`);
                            setIsOpen(false);
                          }}
                        >
                          <h4 className="result-title">{article.title}</h4>
                          <p className="result-excerpt">{article.excerpt}</p>
                          <div className="result-meta">
                            <span className="result-category">{article.category}</span>
                            <span className="result-time">{article.readTime}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="no-results">No results found</p>
                  )}
                </div>
              ) : (
                <div className="suggestions-section">
                  <div className="suggestion-group">
                    <h3 className="suggestion-title">
                      <span className="suggestion-icon">🕒</span>
                      Recent Searches
                    </h3>
                    <div className="suggestion-tags">
                      {recentSearches.map((search, index) => (
                        <button
                          key={index}
                          className="suggestion-tag"
                          onClick={() => handleQuickSearch(search)}
                        >
                          {search}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="suggestion-group">
                    <h3 className="suggestion-title">Popular Searches</h3>
                    <div className="suggestion-tags">
                      {popularSearches.map((search, index) => (
                        <button
                          key={index}
                          className="suggestion-tag"
                          onClick={() => handleQuickSearch(search)}
                        >
                          {search}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SearchModal;