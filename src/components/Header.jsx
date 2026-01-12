// src/components/Header.jsx
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Header() {
  // Ленивая инициализация: читаем из localStorage только один раз
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  // Синхронизируем атрибут HTML при изменении темы
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">TechShop</Link>
        <nav>
          <Link to="/">Каталог</Link>
          <button onClick={toggleTheme} className="theme-toggle">
            {darkMode ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  );
}