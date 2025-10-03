import React from "react";
import AnimatedItem from "./AnimatedItem";

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <AnimatedItem>
          <h2 className="section-title">Contact Us</h2>
        </AnimatedItem>

        <div className="contact-card">
          <div className="contact-details">
            <AnimatedItem><p><strong>Physical (H.O):</strong> 9 A Church Street, Polokwane 0700</p></AnimatedItem>
            <AnimatedItem><p><strong>Postal:</strong> Box 3231, Polokwane 0700</p></AnimatedItem>
            <AnimatedItem><p><strong>Tel:</strong> <a href="tel:+27728334542">+27 (0) 72 833 4542</a></p></AnimatedItem>
            <AnimatedItem><p><strong>Fax:</strong> <a href="tel:+27152913648">+27 (0) 15 291 3648</a></p></AnimatedItem>
            <AnimatedItem><p><strong>Email:</strong> <a href="mailto:projects@bahurutshi.co.za">projects@bahurutshi.co.za</a></p></AnimatedItem>
            <AnimatedItem><p><strong>Physical (Branch):</strong> 50 Electron Ave, Isando, Johannesburg 1619</p></AnimatedItem>
          </div>

          <div className="contact-map">
            <iframe
              title="Bahurutshi Johannesburg"
              src="https://www.google.com/maps?q=50%20Electron%20Ave,%20Isando,%20Johannesburg&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
