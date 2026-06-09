import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css';

function App() {
  // GSAP Entrance Animations
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Hide initial elements to avoid flashes of unstyled layouts
    gsap.set(
      [
        '.hero-top-navbar',
        '.hero-tagline-minimal',
        '.hero-name-fullscreen',
        '.hero-subtitle-minimal',
        '.hero-scroll-btn',
        '.hero-sound-controls'
      ],
      {
        opacity: 0,
        y: 20
      }
    );

    // Run entrance timeline
    tl.to('.hero-top-navbar', {
      y: 0,
      opacity: 1,
      duration: 1.0,
      delay: 0.2
    })
    .to('.hero-tagline-minimal', {
      y: 0,
      opacity: 1,
      duration: 0.8
    }, '-=0.6')
    .to('.hero-name-fullscreen', {
      y: 0,
      opacity: 1,
      duration: 1.0
    }, '-=0.6')
    .to('.hero-subtitle-minimal', {
      y: 0,
      opacity: 1,
      duration: 0.8
    }, '-=0.6')
    .to(['.hero-scroll-btn', '.hero-sound-controls'], {
      y: 0,
      opacity: 1,
      stagger: 0.15,
      duration: 0.8
    }, '-=0.5');
  }, []);

  return (
    <div className="portfolio-app">
      {/* Main Pages Layout */}
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
