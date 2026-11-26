import React from 'react';

export default function Navbar({ favoritesCount = 0 }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="/" className="logo">
          🎬 <span>MoodWatch</span>
        </a>
        <nav className="nav-menu">
          <a href="#catalog" className="nav-link">
            Каталог
          </a>
          <a href="#favorites" className="nav-link nav-fav">
            Избранное {favoritesCount > 0 && <span className="badge">{favoritesCount}</span>}
          </a>
        </nav>
      </div>
    </header>
  );
}