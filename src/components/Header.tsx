import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme, ThemeMode, ColorScheme } from '../context/ThemeContext';
import AnimatedLogo from './AnimatedLogo';
import AuthModal from './AuthModal';
import SearchModal from './SearchModal';
import './Header.css';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme, isDarkMode, toggleTheme, updateTheme } = useTheme();
  const navigate = useNavigate();
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleThemeChange = (mode: ThemeMode) => {
    updateTheme({ mode });
    setShowThemeMenu(false);
  };

  const handleColorSchemeChange = (colorScheme: ColorScheme) => {
    updateTheme({ colorScheme });
  };

  const getThemeIcon = () => {
    switch (theme.mode) {
      case 'light': return '☀️';
      case 'dark': return '🌙';
      case 'auto': return '⚡';
      default: return '🌙';
    }
  };

  return (
    <header className="header glass">
      <div className="header-container">
        <div className="header-left">
          <Link to="/" className="logo-link">
            <AnimatedLogo />
          </Link>
          <nav className="main-nav">
            <button 
              className="nav-button modern-nav-btn" 
              onClick={() => handleNavigation('/')}
            >
              🏠 Home
            </button>
            <button 
              className="nav-button modern-nav-btn" 
              onClick={() => handleNavigation('/?category=world')}
            >
              🌍 World
            </button>
            <button 
              className="nav-button modern-nav-btn" 
              onClick={() => handleNavigation('/?category=politics')}
            >
              ⚖️ Politics
            </button>
            <button 
              className="nav-button modern-nav-btn" 
              onClick={() => handleNavigation('/?category=business')}
            >
              💼 Business
            </button>
            <button 
              className="nav-button modern-nav-btn" 
              onClick={() => handleNavigation('/?category=technology')}
            >
              💻 Tech
            </button>
            <button 
              className="nav-button modern-nav-btn" 
              onClick={() => handleNavigation('/?category=sports')}
            >
              ⚽ Sports
            </button>
          </nav>
        </div>
        
        <div className="header-right">
          <SearchModal />
          
          {/* Advanced Theme Controls */}
          <div className="theme-controls">
            <button 
              className="theme-toggle modern-theme-btn"
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              title={`Theme: ${theme.mode} | Color: ${theme.colorScheme}`}
            >
              <span className="theme-icon">{getThemeIcon()}</span>
            </button>
            
            {showThemeMenu && (
              <div className="theme-menu glass">
                <div className="theme-option-group">
                  <h4>Theme Mode</h4>
                  <button 
                    className={`theme-option ${theme.mode === 'light' ? 'active' : ''}`}
                    onClick={() => handleThemeChange('light')}
                  >
                    ☀️ Light
                  </button>
                  <button 
                    className={`theme-option ${theme.mode === 'dark' ? 'active' : ''}`}
                    onClick={() => handleThemeChange('dark')}
                  >
                    🌙 Dark
                  </button>
                  <button 
                    className={`theme-option ${theme.mode === 'auto' ? 'active' : ''}`}
                    onClick={() => handleThemeChange('auto')}
                  >
                    ⚡ Auto
                  </button>
                </div>
                
                <div className="theme-option-group">
                  <h4>Color Scheme</h4>
                  <div className="color-schemes">
                    <button 
                      className={`color-option blue ${theme.colorScheme === 'blue' ? 'active' : ''}`}
                      onClick={() => handleColorSchemeChange('blue')}
                    />
                    <button 
                      className={`color-option green ${theme.colorScheme === 'green' ? 'active' : ''}`}
                      onClick={() => handleColorSchemeChange('green')}
                    />
                    <button 
                      className={`color-option purple ${theme.colorScheme === 'purple' ? 'active' : ''}`}
                      onClick={() => handleColorSchemeChange('purple')}
                    />
                    <button 
                      className={`color-option orange ${theme.colorScheme === 'orange' ? 'active' : ''}`}
                      onClick={() => handleColorSchemeChange('orange')}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <span className="live-badge pulse-glow" onClick={() => handleNavigation('/video')}>
            🔴 LIVE
          </span>
          
          {user ? (
            <div className="user-actions">
              <button 
                className="profile-button modern-nav-btn" 
                onClick={() => handleNavigation('/profile')}
              >
                👤 Profile
              </button>
              <button 
                className="logout-button modern-nav-btn" 
                onClick={logout}
              >
                🚪 Logout
              </button>
            </div>
          ) : (
            <AuthModal />
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;