import React, { useState, useEffect } from 'react';
import "@fortawesome/fontawesome-free/css/all.min.css";
import NavBar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Safety from "./components/Safety.jsx";
import Gallery from "./components/Gallery.jsx";
import Affiliations from "./components/Affiliations.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import FloatingActionBar from "./components/FloatingActionBar.jsx";
import MissionVision from "./components/MissionVision.jsx";
import Preloader from "./components/Preloader.jsx";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show preloader for 1.5 seconds
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    // Render only the preloader while loading
    return <Preloader />;
  }

  // Once loading is done, render the actual page content
  return (
    <>
      <NavBar />
      <Hero />
      <About />
      <MissionVision />
      <Services />
      <Safety />
      <Affiliations />
      <Gallery />
      <Contact />
      <FloatingActionBar />
      <Footer />
    </>
  );
}

export default App;
