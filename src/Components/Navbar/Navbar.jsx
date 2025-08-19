import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="nav">
      {/* Logo */}
      <div className="nav-logo">Death-Cars</div>

      {/* Hamburger Icon (visible only on mobile) */}
      <div className="nav-hamburger" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "✖" : "☰"}
      </div>

      {/* Menu */}
      <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
        <li>Home</li>
        <li>Explore</li>
        <li>About</li>
        <li className="nav-contact">Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
