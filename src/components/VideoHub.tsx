import React from 'react';
import './VideoHub.css';

const VideoHub: React.FC = () => {
  const videos = [
    {
      id: 1,
      title: 'Climate Summit: Historic Agreement Signed',
      duration: '15:42',
      views: '124.5K',
      category: 'World News',
      isLive: false
    },
    {
      id: 2,
      title: 'Live: Global Markets Update',
      duration: 'LIVE',
      views: '8.2K',
      category: 'Business',
      isLive: true
    },
    {
      id: 3,
      title: 'Tech Innovation 2024 Roundup',
      duration: '22:18',
      views: '89.3K',
      category: 'Technology',
      isLive: false
    },
    {
      id: 4,
      title: 'Sports Highlights Weekly',
      duration: '18:05',
      views: '156.7K',
      category: 'Sports',
      isLive: false
    }
  ];

  return (
    <div className="video-hub">
      <div className="video-header">
        <div>
          <h1>Video Hub</h1>
          <p className="video-subtitle">Watch the latest news broadcasts and reports</p>
        </div>
        <span className="live-indicator">LIVE</span>
      </div>

      <div className="videos-grid">
        {videos.map(video => (
          <div key={video.id} className="video-card">
            <div className="video-thumbnail">
              <div className="video-placeholder">
                <span className="play-icon">▶</span>
                {video.isLive && (
                  <span className="live-badge">LIVE</span>
                )}
              </div>
            </div>
            <div className="video-content">
              <div className="video-header-row">
                <span className="video-category">{video.category}</span>
                <span className="video-duration">
                  <span className="duration-icon">⏱️</span>
                  {video.duration}
                </span>
              </div>
              <h3 className="video-title">{video.title}</h3>
              <div className="video-views">
                <span className="views-icon">👁️</span>
                {video.views} views
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="load-more-container">
        <button className="load-more-button">
          Load More Videos
        </button>
      </div>
    </div>
  );
};

export default VideoHub;