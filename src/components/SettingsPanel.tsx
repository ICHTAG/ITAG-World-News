import React, { useState, useEffect } from 'react';
import { useTheme, ContrastLevel } from '../context/ThemeContext';
import './SettingsPanel.css';

interface Settings {
  darkMode: boolean;
  fontSize: string;
  notifications: boolean;
  emailDigest: boolean;
  autoPlay: boolean;
  dataSaver: boolean;
  reduceMotion: boolean;
  highContrast: boolean;
  saturation: number;
}

const SettingsPanel: React.FC = () => {
  const { theme, updateTheme } = useTheme();
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('itag-settings');
    return saved ? JSON.parse(saved) : {
      darkMode: theme.mode === 'dark',
      fontSize: 'medium',
      notifications: true,
      emailDigest: true,
      autoPlay: false,
      dataSaver: false,
      reduceMotion: false,
      highContrast: false,
      saturation: 100
    };
  });

  useEffect(() => {
    localStorage.setItem('itag-settings', JSON.stringify(settings));
    
    // Apply settings to theme
    updateTheme({
      contrast: settings.highContrast ? 'high' : 'normal',
      reduceMotion: settings.reduceMotion,
      saturation: settings.saturation
    });
    
    // Apply font size
    document.documentElement.style.fontSize = 
      settings.fontSize === 'small' ? '14px' :
      settings.fontSize === 'large' ? '18px' : '16px';
  }, [settings, updateTheme]);

  const handleSettingChange = (key: keyof Settings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const resetToDefaults = () => {
    const defaultSettings = {
      darkMode: false,
      fontSize: 'medium',
      notifications: true,
      emailDigest: true,
      autoPlay: false,
      dataSaver: false,
      reduceMotion: false,
      highContrast: false,
      saturation: 100
    };
    setSettings(defaultSettings);
  };

  return (
    <div className="settings-panel">
      <div className="settings-header">
        <h1 className="settings-title gradient-text">Settings</h1>
        <p className="settings-subtitle">Customize your ITAG News experience</p>
      </div>

      <div className="settings-grid">
        {/* Appearance Settings */}
        <div className="settings-card modern-card">
          <h2 className="settings-card-title">
            🎨 Appearance & Accessibility
          </h2>
          
          <div className="setting-item">
            <div className="setting-info">
              <label className="setting-label">Color Saturation</label>
              <p className="setting-desc">Adjust color intensity</p>
            </div>
            <div className="setting-control">
              <input
                type="range"
                min="0"
                max="100"
                value={settings.saturation}
                onChange={(e) => handleSettingChange('saturation', parseInt(e.target.value))}
                className="saturation-slider"
              />
              <span className="slider-value">{settings.saturation}%</span>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="high-contrast" className="setting-label">High Contrast</label>
              <p className="setting-desc">Increase contrast for better readability</p>
            </div>
            <div className="setting-control">
              <input
                type="checkbox"
                id="high-contrast"
                checked={settings.highContrast}
                onChange={(e) => handleSettingChange('highContrast', e.target.checked)}
                className="toggle-switch modern-toggle"
              />
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="reduce-motion" className="setting-label">Reduce Motion</label>
              <p className="setting-desc">Minimize animations and transitions</p>
            </div>
            <div className="setting-control">
              <input
                type="checkbox"
                id="reduce-motion"
                checked={settings.reduceMotion}
                onChange={(e) => handleSettingChange('reduceMotion', e.target.checked)}
                className="toggle-switch modern-toggle"
              />
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="font-size" className="setting-label">Font Size</label>
              <p className="setting-desc">Adjust text size for comfortable reading</p>
            </div>
            <div className="setting-control">
              <select 
                id="font-size"
                value={settings.fontSize}
                onChange={(e) => handleSettingChange('fontSize', e.target.value)}
                className="setting-select modern-input"
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content Settings */}
        <div className="settings-card modern-card">
          <h2 className="settings-card-title">📱 Content & Behavior</h2>
          
          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="auto-play" className="setting-label">Auto-play Videos</label>
              <p className="setting-desc">Automatically play videos in articles</p>
            </div>
            <div className="setting-control">
              <input
                type="checkbox"
                id="auto-play"
                checked={settings.autoPlay}
                onChange={(e) => handleSettingChange('autoPlay', e.target.checked)}
                className="toggle-switch modern-toggle"
              />
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="data-saver" className="setting-label">Data Saver Mode</label>
              <p className="setting-desc">Reduce data usage when possible</p>
            </div>
            <div className="setting-control">
              <input
                type="checkbox"
                id="data-saver"
                checked={settings.dataSaver}
                onChange={(e) => handleSettingChange('dataSaver', e.target.checked)}
                className="toggle-switch modern-toggle"
              />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-card modern-card">
          <h2 className="settings-card-title">🔔 Notifications</h2>
          
          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="notifications" className="setting-label">Push Notifications</label>
              <p className="setting-desc">Receive breaking news alerts</p>
            </div>
            <div className="setting-control">
              <input
                type="checkbox"
                id="notifications"
                checked={settings.notifications}
                onChange={(e) => handleSettingChange('notifications', e.target.checked)}
                className="toggle-switch modern-toggle"
              />
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="email-digest" className="setting-label">Daily Digest</label>
              <p className="setting-desc">Get top stories in your email</p>
            </div>
            <div className="setting-control">
              <input
                type="checkbox"
                id="email-digest"
                checked={settings.emailDigest}
                onChange={(e) => handleSettingChange('emailDigest', e.target.checked)}
                className="toggle-switch modern-toggle"
              />
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="settings-card modern-card">
          <h2 className="settings-card-title">💾 Data Management</h2>
          
          <div className="setting-item">
            <div className="setting-info">
              <label className="setting-label">Clear Cache</label>
              <p className="setting-desc">Free up storage space</p>
            </div>
            <div className="setting-control">
              <button 
                className="manage-button btn-modern"
                onClick={() => {
                  localStorage.removeItem('itag-news-cache');
                  alert('Cache cleared successfully!');
                }}
              >
                Clear Cache
              </button>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label className="setting-label">Export Data</label>
              <p className="setting-desc">Download your reading history</p>
            </div>
            <div className="setting-control">
              <button 
                className="manage-button btn-modern"
                onClick={() => {
                  const data = {
                    bookmarks: localStorage.getItem('itag-bookmarks'),
                    readingHistory: localStorage.getItem('itag-reading-history'),
                    settings: localStorage.getItem('itag-settings')
                  };
                  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'itag-news-data.json';
                  a.click();
                  URL.revokeObjectURL(url);
                }}
              >
                Export Data
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button 
          className="save-button btn-modern"
          onClick={() => alert('Settings saved successfully!')}
        >
          💾 Save Changes
        </button>
        <button className="reset-button btn-modern" onClick={resetToDefaults}>
          🔄 Reset to Defaults
        </button>
      </div>
    </div>
  );
};

export default SettingsPanel;