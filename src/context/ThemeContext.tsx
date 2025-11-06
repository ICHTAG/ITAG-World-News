import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark' | 'auto';
export type ColorScheme = 'blue' | 'green' | 'purple' | 'orange';
export type ContrastLevel = 'normal' | 'high';

interface ThemeSettings {
  mode: ThemeMode;
  colorScheme: ColorScheme;
  contrast: ContrastLevel;
  reduceMotion: boolean;
  saturation: number;
}

interface ThemeContextType {
  theme: ThemeSettings;
  isDarkMode: boolean;
  updateTheme: (settings: Partial<ThemeSettings>) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeSettings>(() => {
    const saved = localStorage.getItem('itag-theme-settings');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      mode: 'light',
      colorScheme: 'blue',
      contrast: 'normal',
      reduceMotion: false,
      saturation: 100
    };
  });

  const isDarkMode = theme.mode === 'dark' || 
    (theme.mode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  useEffect(() => {
    localStorage.setItem('itag-theme-settings', JSON.stringify(theme));
    applyThemeToDocument();
  }, [theme]);

  const applyThemeToDocument = () => {
    const root = document.documentElement;
    
    // Set theme class
    if (isDarkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }

    // Set color scheme
    root.setAttribute('data-color-scheme', theme.colorScheme);
    root.setAttribute('data-contrast', theme.contrast);
    
    // Apply saturation
    root.style.filter = `saturate(${theme.saturation}%)`;
    
    // Apply motion preferences
    if (theme.reduceMotion) {
      root.style.setProperty('--animation-duration', '0.1s');
    } else {
      root.style.setProperty('--animation-duration', '0.3s');
    }
  };

  const updateTheme = (newSettings: Partial<ThemeSettings>) => {
    setTheme(prev => ({ ...prev, ...newSettings }));
  };

  const toggleTheme = () => {
    setTheme(prev => ({
      ...prev,
      mode: prev.mode === 'light' ? 'dark' : 'light'
    }));
  };

  const value: ThemeContextType = {
    theme,
    isDarkMode,
    updateTheme,
    toggleTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};