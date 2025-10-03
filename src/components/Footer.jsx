import React from "react";
import { FaPhone, FaMobileAlt, FaEnvelope } from "react-icons/fa";
import AnimatedItem from "./AnimatedItem";
import logoImg from "../assets/bahurutshi_logo.jpg";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Company Details */}
        <div className="footer-column">
          <AnimatedItem>
            <h3>Company Details</h3>
          </AnimatedItem>
          <AnimatedItem>
            <p><strong>Registration No:</strong> 2011/132713/07</p>
          </AnimatedItem>
          <AnimatedItem>
            <p><strong>VAT Reg. No:</strong> 4690285467</p>
          </AnimatedItem>
          <AnimatedItem>
            <a href="#home" className="footer-logo">
              <img src={logoImg} alt="Bahurutshi Logo" />
            </a>
          </AnimatedItem>
        </div>

        {/* Addresses */}
        <div className="footer-column">
          <AnimatedItem>
            <h3>Addresses</h3>
          </AnimatedItem>
          <AnimatedItem>
            <p><strong>Head Office:</strong><br />9 A Church Street, Polokwane 0700</p>
          </AnimatedItem>
          <AnimatedItem>
            <p><strong>Postal:</strong><br />Box 3231, Polokwane 0700</p>
          </AnimatedItem>
          <AnimatedItem>
            <p><strong>Branch:</strong><br />50 Electron Ave, Isando Johannesburg 1619</p>
          </AnimatedItem>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <AnimatedItem>
            <h3>Contact</h3>
          </AnimatedItem>
          <AnimatedItem>
            <p>
              <FaPhone />{" "}
              <a href="tel:+27152913648">+27 (0) 15 291 3648</a>
            </p>
          </AnimatedItem>
          <AnimatedItem>
            <p>
              <FaMobileAlt />{" "}
              <a href="tel:+27728334542">+27 (0) 72 833 4542</a>
            </p>
          </AnimatedItem>
          <AnimatedItem>
            <p>
              <FaEnvelope />{" "}
              <a href="mailto:projects@bahurutshi.co.za">projects@bahurutshi.co.za</a>
            </p>
          </AnimatedItem>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <AnimatedItem>
            <h3>Quick Links</h3>
          </AnimatedItem>
          <ul className="footer-links">
            {["home", "about", "services", "safety", "affiliations", "contact"].map((link, index) => (
              <AnimatedItem key={index} style={{ transitionDelay: `${index * 0.05}s` }}>
                <li>
                  <a href={`#${link}`}>{link.charAt(0).toUpperCase() + link.slice(1)}</a>
                </li>
              </AnimatedItem>
            ))}
          </ul>
        </div>
      </div>

      <AnimatedItem>
        <div className="footer-bottom">
          <p>
            &copy;{" "}
            2025 Bahurutshi Building Projects. All Rights Reserved by <a
              className="hyperlink"
              href="https://singularitytech.co.za/"
              target="_blank"
              rel="noopener noreferrer"
            >
              SingularityTech
            </a>.
          </p>
        </div>
      </AnimatedItem>
    </footer>
  );
}

export default Footer;
