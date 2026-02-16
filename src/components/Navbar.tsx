"use client";

import React from "react";

const Navbar = () => {
  return (
    <header>
      <nav>
        <ul>
          <li className="logo">BrewCode</li>
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Menu</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
          <li className="cta">
            <a href="#">Order Now</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
