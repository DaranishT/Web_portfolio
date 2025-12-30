import React, { useState } from 'react';
import DarkMode from './components/DarkMode';
import LightMode from './components/LightMode';

export default function App() {
  // Default to 'light' mode (HR Friendly)
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      {theme === 'dark' ? (
        <DarkMode onToggle={toggleTheme} />
      ) : (
        <LightMode onToggle={toggleTheme} />
      )}
    </>
  );
}