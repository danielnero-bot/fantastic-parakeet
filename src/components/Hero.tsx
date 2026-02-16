"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Hero = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Hero Animations
      gsap.from(".hero-text h1", {
        duration: 1.2,
        y: 100,
        opacity: 0,
        ease: "power4.out",
        delay: 0.5,
      });

      gsap.from(".hero-text p", {
        duration: 1.2,
        y: 50,
        opacity: 0,
        ease: "power4.out",
        delay: 0.7,
      });

      gsap.from(".hero-btns", {
        duration: 1.2,
        y: 50,
        opacity: 0,
        ease: "power4.out",
        delay: 0.9,
      });

      gsap.from(".hero-image", {
        duration: 1.5,
        scale: 0.8,
        opacity: 0,
        ease: "elastic.out(1, 0.5)",
        delay: 0.5,
      });
    },
    { scope: container }
  );

  return (
    <div className="hero" ref={container}>
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            Architecting <br />
            the Perfect <span className="highlight">Brew</span>
          </h1>
          <p>
            Where precision engineering meets the art of coffee. Experience the
            synergy of code and caffeine in every sip.
          </p>
          <div className="hero-btns">
            <button className="btn-primary">Explore Menu</button>
            <button className="btn-secondary">Our Story</button>
          </div>
        </div>
        <div className="hero-image">
          <Image
            src="/coffee-hero.png"
            alt="Premium Coffee"
            width={500}
            height={500}
            priority
          />
          <div className="image-glow"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
