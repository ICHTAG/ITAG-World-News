import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './AuthModal.css';

const AuthModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const { login, signup } = useAuth();

  const handleDemoLogin = () => {
    login('demo@itag.com', 'demo123');
    setIsOpen(false);
    alert('Welcome! You have successfully logged in with the demo account.');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      login(loginEmail, loginPassword);
      setIsOpen(false);
      alert('Welcome back! You have successfully logged in.');
    } else {
      alert('Please enter both email and password.');
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (signupName && signupEmail && signupPassword) {
      signup(signupName, signupEmail, signupPassword);
      setIsOpen(false);
      alert('Account created! Welcome to ITAG World News.');
    } else {
      alert('Please fill in all fields.');
    }
  };

  return (
    <>
      <button className="auth-button" onClick={() => setIsOpen(true)}>
        Sign In
      </button>
      
      {isOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Welcome to ITAG World News</h2>
              <button 
                className="close-button"
                onClick={() => setIsOpen(false)}
              >
                ×
              </button>
            </div>
            
            <div className="auth-tabs">
              <button 
                className={`tab ${activeTab === 'login' ? 'active' : ''}`}
                onClick={() => setActiveTab('login')}
              >
                Login
              </button>
              <button 
                className={`tab ${activeTab === 'signup' ? 'active' : ''}`}
                onClick={() => setActiveTab('signup')}
              >
                Sign Up
              </button>
            </div>
            
            <div className="auth-form">
              {activeTab === 'login' && (
                <form onSubmit={handleLogin} className="form">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input 
                      id="email" 
                      type="email" 
                      placeholder="Enter your email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input 
                      id="password" 
                      type="password" 
                      placeholder="Enter your password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="submit-button">
                    Sign In
                  </button>
                </form>
              )}
              
              {activeTab === 'signup' && (
                <form onSubmit={handleSignup} className="form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input 
                      id="name" 
                      placeholder="Enter your full name"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="signup-email">Email</label>
                    <input 
                      id="signup-email" 
                      type="email" 
                      placeholder="Enter your email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="signup-password">Password</label>
                    <input 
                      id="signup-password" 
                      type="password" 
                      placeholder="Create a password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="submit-button">
                    Create Account
                  </button>
                </form>
              )}
            </div>
            
            <div className="demo-section">
              <button className="demo-button" onClick={handleDemoLogin}>
                Try Demo Account
              </button>
              <p className="demo-info">
                Demo: demo@itag.com / demo123
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AuthModal;