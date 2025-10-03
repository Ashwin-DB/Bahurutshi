import React from "react";
import AnimatedItem from "./AnimatedItem";
import aboutImg from "../assets/about_img.jpg";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        {/* Text on the left */}
        <div className="about-text">
          <AnimatedItem>
            <h2 className="section-title">About Bahurutshi Trading Projects</h2>
          </AnimatedItem>
          <AnimatedItem>
            <p>
              Bahurutshi Trading Projects Pty (Ltd) is a professional construction company providing Building Construction, Electrification, Roads, and Project Management services. Fully BEE-compliant, we serve Municipalities, Government Parastatals, and Private Companies.
            </p>
          </AnimatedItem>
          <AnimatedItem>
            <p>
              Established in 2011, we are 100% South African owned and aim to deliver excellence through operational involvement, social responsibility, and high-quality service.
            </p>
          </AnimatedItem>
        </div>

        {/* Image on the right */}
        <div className="about-image">
          <img src={aboutImg} alt="About Bahurutshi" />
        </div>
      </div>
    </section>
  );
}

export default About;
