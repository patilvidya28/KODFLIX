import React, { useEffect, useRef, useState } from "react";
import "../styles/Header.css";

const Header = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      inputRef.current?.focus();
    }
  }, [isSearchOpen]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="header-content">
        <a className="logo" href="#home" aria-label="KODFLIX home">
          <span className="kodflix-logo">KODFLIX</span>
        </a>

        <nav className="nav-links">
          <a href="#home" className="nav-link">
            Home
          </a>
          <a href="#originals" className="nav-link">TV Shows</a>
          <a href="#popular" className="nav-link">Movies</a>
          <a href="#trending" className="nav-link">New & Popular</a>
        </nav>

        <form
          className={`search-form ${isSearchOpen ? "open" : ""}`}
          onSubmit={handleSearchSubmit}
          role="search"
        >
          <button
            type="button"
            className="search-toggle"
            aria-label={isSearchOpen ? "Close search" : "Open search"}
            onClick={() => {
              const next = !isSearchOpen;
              setIsSearchOpen(next);
              if (!next) {
                setSearchQuery("");
                onSearch("");
              }
            }}
          >
            <span aria-hidden="true">Search</span>
          </button>
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Titles, people, genres"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </form>
      </div>
    </header>
  );
};

export default Header;
