import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { NewsProvider } from './context/NewsContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ArticleDetail from './components/ArticleDetail';
import UserProfile from './components/UserProfile';
import VideoHub from './components/VideoHub';
import SettingsPanel from './components/SettingsPanel';
import AuthModal from './components/AuthModal';
import './styles/index.css';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  
  if (!user) {
    return (
      <div className="auth-required">
        <div className="auth-required-content">
          <h1>Welcome to ITAG World News</h1>
          <p>Please sign in or create an account to access our news platform</p>
          <AuthModal />
        </div>
      </div>
    );
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AuthProvider>
          <NewsProvider>
            <div className="app">
              <Header />
              <main className="main-content-wrapper">
                <Routes>
                  <Route path="/" element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/article/:id" element={
                    <ProtectedRoute>
                      <ArticleDetail />
                    </ProtectedRoute>
                  } />
                  <Route path="/profile" element={
                    <ProtectedRoute>
                      <UserProfile />
                    </ProtectedRoute>
                  } />
                  <Route path="/video" element={
                    <ProtectedRoute>
                      <VideoHub />
                    </ProtectedRoute>
                  } />
                  <Route path="/settings" element={
                    <ProtectedRoute>
                      <SettingsPanel />
                    </ProtectedRoute>
                  } />
                </Routes>
              </main>
            </div>
          </NewsProvider>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;