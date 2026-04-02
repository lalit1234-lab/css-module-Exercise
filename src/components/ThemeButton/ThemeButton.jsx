// src/components/ThemeButton/ThemeButton.jsx
import React, { useState, useEffect } from 'react';
import styles from './ThemeButton.module.css';

const ThemeButton = () => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };
  
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [theme]);

  return (
    <button
      className={`${styles.base} ${theme === 'light' ? styles.light : styles.dark}`}
      onClick={toggleTheme}
    >
      <span className={styles.icon}>{theme === 'light' ? '☀️' : '🌙'}</span>
      Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
    </button>
  );
};

export default ThemeButton;
