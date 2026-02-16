"use client";

import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col brand">
          <div className="logo">BrewCode</div>
          <p>
            Premium coffee crafted for developers who appreciate quality code
            and quality brews. Architecting the perfect caffeine intake.
          </p>
          <div className="social-links">
            <a href="#" className="social-icon">
              Gh
            </a>
            <a href="#" className="social-icon">
              Tw
            </a>
            <a href="#" className="social-icon">
              In
            </a>
          </div>
        </div>
        <div className="footer-col links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#">Menu</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>
        <div className="footer-col hours">
          <h3>Opening Hours</h3>
          <div className="hour-row">
            <span>Mon - Fri</span> <span className="badge">24/7</span>
          </div>
          <div className="hour-row">
            <span>Sat - Sun</span> <span className="badge">24/7</span>
          </div>
        </div>
        <div className="footer-col contact">
          <h3>Contact Us</h3>
          <p>
            123 Tech Street
            <br />
            Codeville, 12345
          </p>
          <p className="contact-info">Phone: +1 234 567 890</p>
          <p className="contact-info">Email: info@brewcode.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          &copy; 2026 BrewCode. All rights reserved.{" "}
          <span>Built with Nero.</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
