import React, { useState, useEffect, useRef } from "react";
import { FaCheck, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import AnimatedItem from "./AnimatedItem";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";
import img8 from "../assets/img8.jpg";
import img9 from "../assets/img9.jpg";
import img10 from "../assets/img10.jpg";
import img11 from "../assets/img11.jpg";
import img12 from "../assets/img12.jpg";
import img13 from "../assets/img13.jpg";
import img14 from "../assets/img14.jpg";
import img15 from "../assets/img15.jpg";
import img16 from "../assets/img16.jpg";
import img17 from "../assets/img17.jpg";
import img18 from "../assets/img18.jpg";
import img19 from "../assets/img19.jpg";
import img20 from "../assets/img20.jpg";

const images = [
  img1, img2, img3, img4, img5,
  img6, img7, img8, img9, img10,
  img11, img12, img13, img14, img15,
  img16, img17, img18, img19, img20
];

const projectList = [
  "Woodlands Estate Bendor Polokwane",
  "Waterberry Estate Bendor Polokwane",
  "Woodhill Estate Bendor Polokwane",
  "Serala View Polokwane",
  "Onverwatcht Lephalale",
  "Pusela Estate Tzaneen",
  "Marapong Lephalale",
  "Mokopane Ext 12",
  "Tzaneen Construction of 25 low cost houses",
];

function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <section id="projects" className="projects">
      <div className="container gallery-container">
        <AnimatedItem>
          <h2 className="section-title">Past Projects</h2>
        </AnimatedItem>

        <div className="projects-wrapper">
          {/* Project List */}
          <ul className="projects-list">
            {projectList.map((project, index) => (
              <AnimatedItem
                key={index}
                className="projects-list-item"
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <span className="check-circle">
                  <FaCheck />
                </span>
                {project}
              </AnimatedItem>
            ))}
          </ul>

          {/* Carousel */}
          <div className="projects-carousel">
            <button className="carousel-btn left" onClick={prevSlide}>
              <FaChevronLeft />
            </button>

            <div className="carousel-track" ref={carouselRef} style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {images.map((img, index) => (
                <div key={index} className="carousel-slide">
                  <img src={img} alt={`Project ${index + 1}`} />
                </div>
              ))}
            </div>

            <button className="carousel-btn right" onClick={nextSlide}>
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
