"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const menuItems = [
  {
    image:
      "https://images.unsplash.com/photo-1573256924620-a5111be21fc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3ByZXNzbyUyMHNob3QlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3MDk3ODg5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Espresso",
    description: "Pure, intense shot of energy for your debug sessions",
  },
  {
    image:
      "https://i.pinimg.com/1200x/81/92/7e/81927ee1cf8fcd7715530b0856cf553d.jpg",
    title: "Latte",
    description: "Rich, creamy coffee for your late-night coding",
  },
  {
    image:
      "https://i.pinimg.com/736x/63/9b/08/639b0874b7c1227a6c98cbeae656eba0.jpg",
    title: "Cappuccino",
    description: "Perfect balance of coffee and milk for your daily routine",
  },
  {
    image:
      "https://i.pinimg.com/736x/d5/2e/4e/d52e4e807352c3421ed89d95ddee75a2.jpg",
    title: "Americano",
    description: "Simple, bold coffee for your morning routine",
  },
];

const Menu = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".menu h1, .menu h2", {
        scrollTrigger: {
          trigger: ".menu",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: "power3.out",
      });

      gsap.from(".card", {
        scrollTrigger: {
          trigger: ".grid",
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
        duration: 1,
        y: 60,
        opacity: 0,
        stagger: 0.15,
        ease: "power3.out",
        clearProps: "all",
      });
    },
    { scope: container }
  );

  return (
    <section className="menu" id="menu" ref={container}>
      <h1>Our Menu</h1>
      <h2>Crafted For Peak Performance</h2>
      <div className="menu-items">
        <div className="grid">
          {menuItems.map((item, index) => (
            <div className="card" key={index}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "250px",
                  marginBottom: "1.5rem",
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button>Add to Order</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
