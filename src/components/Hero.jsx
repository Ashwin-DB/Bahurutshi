import React from "react";
import AnimatedItem from "./AnimatedItem";
import heroImg from "../assets/hero_img.jpg";

function Hero() {
  return (
    <>
      <div id="home"></div>
      <section
        id="hero"
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${heroImg})`,
        }}
      >
        <AnimatedItem>
          <h1>Building with Integrity, Reliability & Innovation</h1>
        </AnimatedItem>

        <AnimatedItem>
          <p>
            Bahurutshi Building Projects – Your trusted partner in construction,
            electrification & roads.
          </p>
        </AnimatedItem>

        <AnimatedItem>
          <div className="hero-buttons">
            <a href="#services" className="btn">
              Our Services
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Us
            </a>
          </div>
        </AnimatedItem>
      </section>
    </>
  );
}

export default Hero;
