"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const About = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".about-header span, .about-header h2", {
        scrollTrigger: {
          trigger: ".about-header",
          start: "top 85%",
        },
        duration: 1.2,
        y: 50,
        opacity: 0,
        stagger: 0.3,
        ease: "power4.out",
      });

      gsap.from(".about-text p, .stat-item", {
        scrollTrigger: {
          trigger: ".about-text",
          start: "top 80%",
        },
        duration: 1,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: "power3.out",
      });

      gsap.from(".about-visual", {
        scrollTrigger: {
          trigger: ".about-visual",
          start: "top 80%",
        },
        duration: 1.5,
        x: 50,
        opacity: 0,
        ease: "power3.out",
      });
    },
    { scope: container }
  );

  return (
    <section className="about" id="about" ref={container}>
      <div className="about-header">
        <span className="sub-label">Our Story</span>
        <h2>
          Where Code Meets <span className="accent-text">Coffee Culture</span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <p className="lead">
            Founded by developers for developers, BrewCode is more than just a
            coffee shop. It's a sanctuary where great ideas are born over
            exceptional coffee.
          </p>
          <p>
            We understand the unique needs of the tech community and have
            crafted every aspect of our space and menu to fuel innovation. From
            our lightning-fast WiFi to our ergonomic seating, we've thought of
            everything to make your coding sessions as productive as possible.
          </p>

          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Uptime</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Power Outlets</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1Gbps</span>
              <span className="stat-label">Fiber Sync</span>
            </div>
          </div>
        </div>
        <div className="about-visual">
          <div className="visual-box">
            <img
              src="https://i.pinimg.com/736x/9a/5f/a9/9a5fa932d1c711a2408b51a034acfb4d.jpg"
              alt="Architectural Office Space"
            />
            <div className="visual-overlay"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
