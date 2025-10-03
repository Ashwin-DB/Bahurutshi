import React from "react";

function FloatingActionBar() {
  return (
    <div className="floating-action-bar">
      <a href="#home" className="fab-icon arrow-up">
        <i className="fa-solid fa-arrow-up"></i>
      </a>
      <a href="tel:+27728334542" className="fab-icon phone">
        <i className="fa-solid fa-phone"></i>
      </a>
      <a href="mailto:projects@bahurutshi.co.za" className="fab-icon email">
        <i className="fa-solid fa-envelope"></i>
      </a>
    </div>
  );
}

export default FloatingActionBar;
