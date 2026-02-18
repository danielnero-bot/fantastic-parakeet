"use client";

import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <nav className={isOpen ? "nav-open" : ""}>
        <div className="nav-header">
           <li className="logo">BrewCode</li>
           <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
              <span className={`hamburger ${isOpen ? "active" : ""}`}></span>
           </button>
        </div>
        <ul className={isOpen ? "active" : ""}>
          <li>
            <a href="#" onClick={() => setIsOpen(false)}>Home</a>
          </li>
          <li>
            <a href="#menu" onClick={() => setIsOpen(false)}>Menu</a>
          </li>
          <li>
            <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          </li>
          <li>
            <a href="#" onClick={() => setIsOpen(false)}>Contact</a>
          </li>
          <li className="cta">
            <a href="#" onClick={() => setIsOpen(false)}>Order Now</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
