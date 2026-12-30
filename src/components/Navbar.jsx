import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import '../styles/navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* BRAND */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-name">RAY.</span>
          <span className="brand-subtitle">BEAUTY ARTISTRY</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className={`nav-links ${menuOpen ? 'nav-active' : ''}`}>

          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/portfolio" onClick={closeMenu}>
            Portfolio
          </NavLink>

          <NavLink to="/services" onClick={closeMenu}>
            Services
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          {/* MOBILE BOOKING */}
          <Link
            to="/booking"
            className="mobile-booking"
            onClick={closeMenu}
          >
            Book an Appointment <ArrowUpRight size={16} />
          </Link>

        </nav>

        {/* DESKTOP BOOKING */}
        <Link to="/booking" className="nav-booking">
          <span>BOOK AN APPOINTMENT</span>
          <ArrowUpRight size={15} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;