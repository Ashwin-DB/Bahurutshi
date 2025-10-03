import React from "react";
import AnimatedItem from "./AnimatedItem";

import buildingImg from "../assets/building.jpg";
import electricalImg from "../assets/about_img.jpg";
import mechanicalImg from "../assets/mechanical.jpg";
import residentialImg from "../assets/residential_cons.jpg";
import civilImg from "../assets/civil.jpg";

function Services() {
  const services = [
    {
      title: "Building Construction Works",
      img: buildingImg,
      items: [
        { text: "Schools", icon: "fas fa-school" },
        { text: "Sanitation facilities", icon: "fas fa-toilet" },
        { text: "Offices", icon: "fas fa-building" },
        { text: "Houses", icon: "fas fa-home" },
      ],
    },
    {
      title: "Mechanical Works",
      img: mechanicalImg,
      items: [
        { text: "Air conditioning installations", icon: "fas fa-fan" },
        { text: "Maintenance of elevators & lifts", icon: "fas fa-arrows-alt-v" },
        { text: "Ventilation installations", icon: "fas fa-wind" },
      ],
    },
    {
      title: "Civil Works",
      img: civilImg,
      items: [
        { text: "Road construction", icon: "fas fa-road" },
        { text: "Water reticulation", icon: "fas fa-water" },
        { text: "Storm water", icon: "fas fa-cloud-showers-heavy" },
        { text: "Boreholes", icon: "fas fa-pencil-ruler" },
        { text: "Rural development", icon: "fas fa-building" },
      ],
    },
    {
      title: "Electrical Works",
      img: electricalImg,
      items: [
        { text: "Lighting systems for offices & buildings", icon: "fas fa-lightbulb" },
        { text: "Bulk electricity supply for townships & industrial sites", icon: "fas fa-bolt" },
        { text: "Internal reticulation & distribution systems", icon: "fas fa-network-wired" },
        { text: "Fire detection, security & communication systems", icon: "fas fa-shield-alt" },
        { text: "Lightning protection & earthing systems", icon: "fas fa-bolt" },
      ],
    },
    {
      title: "Residential Construction",
      img: residentialImg,
      items: [
        { text: "Full building packages (stand, plan, finance, construction)", icon: "fas fa-file-alt" },
        { text: "New houses (bank or cash financed)", icon: "fas fa-house-user" },
        { text: "Extensions & renovations", icon: "fas fa-tools" },
        { text: "Property development", icon: "fas fa-city" },
        { text: "Roofing, plumbing, tiling & carpentry", icon: "fas fa-hammer" },
      ],
    },
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <AnimatedItem>
          <h2 className="section-title">Our Services</h2>
        </AnimatedItem>

        <div className="services-grid">
          {services.map((service, index) => (
            <AnimatedItem
              key={index}
              className="service-card"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <img src={service.img} alt={service.title} />
              <h3>{service.title}</h3>
              <ul>
                {service.items.map((item, idx) => (
                  <AnimatedItem
                    key={idx}
                    as="li"
                    style={{ transitionDelay: `${idx * 0.05}s` }}
                  >
                    <i className={item.icon}></i> {item.text}
                  </AnimatedItem>
                ))}
              </ul>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
