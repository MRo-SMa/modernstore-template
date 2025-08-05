import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'default' | 'purple' | 'emerald';
type Font = 'inter' | 'serif' | 'mono';
type Layout = 'compact' | 'spacious';

interface ThemeContextType {
  theme: Theme;
  font: Font;
  layout: Layout;
  setTheme: (theme: Theme) => void;
  setFont: (font: Font) => void;
  setLayout: (layout: Layout) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('default');
  const [font, setFont] = useState<Font>('inter');
  const [layout, setLayout] = useState<Layout>('spacious');

  useEffect(() => {
    // Apply theme to document
    document.body.setAttribute('data-theme', theme);
    
    // Apply font
    document.body.style.fontFamily = font === 'inter' ? '' : 
      font === 'serif' ? 'Georgia, serif' : 
      'Monaco, monospace';
    
    // Apply layout
    document.body.setAttribute('data-layout', layout);
  }, [theme, font, layout]);

  return (
    <ThemeContext.Provider value={{
      theme,
      font,
      layout,
      setTheme,
      setFont,
      setLayout
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
