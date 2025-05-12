import React, { createContext, useContext, useState, useEffect } from 'react';

type ThemeType = 'light' | 'dark' | 'romantic';

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  setTheme: () => {},
});

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeType>('light');

  useEffect(() => {
    // Check if user has a saved theme preference
    const savedTheme = localStorage.getItem('theme') as ThemeType | null;
    if (savedTheme && ['light', 'dark', 'romantic'].includes(savedTheme)) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    // Apply theme to document
    document.documentElement.classList.remove('light', 'dark', 'romantic-theme');
    
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (theme === 'romantic') {
      document.documentElement.classList.add('romantic-theme');
      // Add custom CSS for romantic theme
      const style = document.createElement('style');
      style.id = 'romantic-theme-styles';
      style.innerHTML = `
        .romantic-theme {
          --romantic-primary: #FF6B8B;
          --romantic-secondary: #FFB6C1;
          --romantic-accent: #FF4778;
          --romantic-light: #FFF0F5;
          --romantic-dark: #8B475D;
        }
        .romantic-theme .bg-blue-500 { background-color: var(--romantic-primary) !important; }
        .romantic-theme .bg-blue-600 { background-color: var(--romantic-accent) !important; }
        .romantic-theme .bg-blue-100 { background-color: var(--romantic-light) !important; }
        .romantic-theme .bg-blue-900\\/30 { background-color: rgba(139, 71, 93, 0.3) !important; }
        .romantic-theme .text-blue-500, 
        .romantic-theme .text-blue-600,
        .romantic-theme .text-blue-700 { color: var(--romantic-primary) !important; }
        .romantic-theme .text-blue-400 { color: var(--romantic-accent) !important; }
        .romantic-theme .border-blue-500 { border-color: var(--romantic-primary) !important; }
      `;
      
      const existingStyle = document.getElementById('romantic-theme-styles');
      if (existingStyle) {
        document.head.removeChild(existingStyle);
      }
      document.head.appendChild(style);
    } else {
      const romanticStyle = document.getElementById('romantic-theme-styles');
      if (romanticStyle) {
        document.head.removeChild(romanticStyle);
      }
    }
    
    // Save theme preference
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);