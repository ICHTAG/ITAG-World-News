import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('itag-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email: string, password: string) => {
    if (email === 'demo@itag.com' && password === 'demo123') {
      const demoUser = {
        id: '1',
        email: 'demo@itag.com',
        name: 'Demo User'
      };
      setUser(demoUser);
      localStorage.setItem('itag-user', JSON.stringify(demoUser));
      return;
    }
    
    const newUser = {
      id: Date.now().toString(),
      email,
      name: email.split('@')[0]
    };
    setUser(newUser);
    localStorage.setItem('itag-user', JSON.stringify(newUser));
  };

  const signup = (name: string, email: string, password: string) => {
    const newUser = {
      id: Date.now().toString(),
      email,
      name: name || email.split('@')[0]
    };
    setUser(newUser);
    localStorage.setItem('itag-user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('itag-user');
  };

  const value: AuthContextType = {
    user,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};