import React from "react";
import AnimatedItem from "./AnimatedItem";

// import logos (place actual images in /assets)
import coidLogo from "../assets/coida.jpeg";
import cidbLogo from "../assets/cidb.png";
import nhbrcLogo from "../assets/nhbrc.png";
import saiceLogo from "../assets/saice.jpg";
import saieeLogo from "../assets/SAIEE.jpeg";
import sabtacoLogo from "../assets/sabtaco_logo.jpg";

function Affiliations() {
  const affiliations = [
    { name: "Construction Industry Development Board", acronym: "CIDB", img: cidbLogo },
    { name: "National Home Builders Registration Council", acronym: "NHBRC", img: nhbrcLogo },
    { name: "South African Institution of Civil Engineering", acronym: "SAICE", img: saiceLogo },
    { name: "South African Institution of Electrical Engineering", acronym: "SAIEE", img: saieeLogo },
    { name: "South African Black Technical Careers Organisation", acronym: "SABTACO", img: sabtacoLogo },
    { name: "Compensation for Occupational Injuries and Diseases", acronym: "COID", img: coidLogo },
  ];

  return (
    <section id="affiliations" className="affiliations">
      <div className="container">
        <AnimatedItem>
          <h2 className="section-title">Affiliations & Certifications</h2>
        </AnimatedItem>

        <div className="affiliations-grid">
          {affiliations.map((item, index) => (
            <AnimatedItem
              key={index}
              className="affiliation-card"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="card-image">
                <img src={item.img} alt={item.name} />
              </div>
              <p className="affiliation-acronym">{item.acronym}</p>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Affiliations;
