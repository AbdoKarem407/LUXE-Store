
import { useState } from "react";
import "./Navbar.css";
import { useId } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="luxe-header">
      <div className="luxe-topbar">
        Free shipping on orders over $100
      </div>

      <nav className="luxe-navbar" aria-label="Main navigation">
<img
  className="luxe-image"
  src={`${import.meta.env.BASE_URL}img.svg`}
  alt="LUXE Logo"
/>

<a
  className="luxe-logo"
  href={import.meta.env.BASE_URL}
  aria-label="Luxe home"
>
  LUXE
</a>
       

        <button
          className="luxe-menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`luxe-nav-content ${menuOpen ? "is-open" : ""}`}>
          <ul className="luxe-nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#Shop">Shop</a></li>
             <li><a href="#About">About</a></li>
              <li><a href="#Contact">Contact</a></li>


           
          
          </ul>

          <div className="luxe-nav-actions">
            <button
              className="luxe-icon-button"
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen((open) => !open)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
              </svg>
            </button>

            <a className="luxe-icon-button" href="/account" aria-label="Account">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M4.8 21a7.2 7.2 0 0 1 14.4 0" />
              </svg>
            </a>

            <a className="luxe-icon-button luxe-cart" href="/cart" aria-label="Shopping cart">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" />
                <circle cx="10" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
              </svg>
              <span  className="luxe-cart-count">0</span>
            </a>
          </div>
        </div>
      </nav>

      {searchOpen && (
        <form
          className="luxe-search"
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
          />
          <button type="submit">Search</button>
        </form>
      )}
    </header>
  );
}
