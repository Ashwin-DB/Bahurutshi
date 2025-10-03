import React from "react";
import AnimatedItem from "./AnimatedItem";

function MissionVision() {
  return (
    <section id="mission-vision" className="mission-vision">
      <div className="container">
        <AnimatedItem>
          <h2 className="section-title">Our Mission & Vision</h2>
        </AnimatedItem>

        <div className="mv-grid">
          {/* Mission Card */}
          <AnimatedItem className="mv-card">
            <h3>Mission Statement</h3>
            <p>
              Our mission is to provide our clients with the most ethical service possible,
              and to preserve and promote excellence by providing value-added diverse services
              to our customers in terms of general contracting and manufacturing with near
              future prospects of expanding our services.
            </p>
          </AnimatedItem>

          {/* Vision Card */}
          <AnimatedItem className="mv-card">
            <h3>Vision Statement</h3>
            <p>
              We aim to bring an unmatched service to our clients through innovative works
              and strengthening social upliftment through job creation. We are committed to
              achieve this through <strong>Integrity</strong> by maintaining the highest standard of quality,
              <strong> Accountability</strong> by providing service to our clients which meet their expectations,
              <strong> Reliability</strong> by fulfilling the needs of the client and <strong>Adaptability</strong> by
              preparing our activities to respond to the demands of the present South African environment.
            </p>
          </AnimatedItem>
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
