import React, { useState, useEffect } from "react";
import logoPic from "../assets/bahurutshi_logo_2.png";

function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 80;
        if (window.scrollY >= sectionTop) current = section.getAttribute("id");
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setSidebarOpen(false); // close sidebar when any link is clicked
  };

  return (
    <header>
      <nav className="navbar">
        <div className="logo-container">
          <img src={logoPic} alt="Bahurutshi Logo" className="logo-img" />
        </div>

        {/* Desktop nav */}
        <ul className="nav-links">
          {["home", "about", "services", "affiliations", "projects", "contact"].map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={activeSection === id ? "active" : ""}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <div
          className={`hamburger ${sidebarOpen ? "open" : ""}`}
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Sidebar */}
        <div className={`sidebar ${sidebarOpen ? "show" : ""}`}>
          {["home", "about", "services", "affiliations", "projects", "contact"].map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={handleLinkClick}
              className={activeSection === id ? "active" : ""}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>

        {/* Optional overlay */}
        <div
          className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`}
          onClick={() => setSidebarOpen(false)}
        ></div>
      </nav>
    </header>
  );
}

export default Navbar;
