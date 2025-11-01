import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Layout = 'default' | 'bytebytego';

interface ThemeContextType {
  layout: Layout;
  toggleLayout: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [layout, setLayout] = useState<Layout>('default');

  useEffect(() => {
    const savedLayout = localStorage.getItem('site-layout') as Layout | null;
    if (savedLayout) setLayout(savedLayout);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-layout', layout);
    localStorage.setItem('site-layout', layout);
  }, [layout]);

  const toggleLayout = () => {
    setLayout(prev => prev === 'default' ? 'bytebytego' : 'default');
  };

  return (
    <ThemeContext.Provider value={{ layout, toggleLayout }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
