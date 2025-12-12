import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'light' | 'dark';
type Direction = 'ltr' | 'rtl';

interface ThemeContextType {
  theme: Theme;
  direction: Direction;
  toggleTheme: () => void;
  toggleDirection: () => void;
  setTheme: (theme: Theme) => void;
  setDirection: (direction: Direction) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as Theme) || 'light';
  });

  const [direction, setDirectionState] = useState<Direction>(() => {
    const saved = localStorage.getItem('direction');
    return (saved as Direction) || 'ltr';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('dir', direction);
    localStorage.setItem('theme', theme);
    localStorage.setItem('direction', direction);
  }, [theme, direction]);

  const toggleTheme = () => {
    setThemeState(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleDirection = () => {
    setDirectionState(prev => prev === 'ltr' ? 'rtl' : 'ltr');
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const setDirection = (newDirection: Direction) => {
    setDirectionState(newDirection);
  };

  return (
    <ThemeContext.Provider value={{ theme, direction, toggleTheme, toggleDirection, setTheme, setDirection }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
