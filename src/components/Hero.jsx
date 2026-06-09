import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const mainVideoRef = useRef(null);
  const ambientVideoRef = useRef(null);
  const heroRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(true);

  // Sync background video with main video
  useEffect(() => {
    const mainVideo = mainVideoRef.current;
    const ambientVideo = ambientVideoRef.current;

    if (!mainVideo || !ambientVideo) return;

    const syncInterval = setInterval(() => {
      if (Math.abs(mainVideo.currentTime - ambientVideo.currentTime) > 0.15) {
        ambientVideo.currentTime = mainVideo.currentTime;
      }
    }, 1000);

    return () => clearInterval(syncInterval);
  }, []);

  // Handle play/pause
  const togglePlay = (e) => {
    e.stopPropagation();
    const mainVideo = mainVideoRef.current;
    const ambientVideo = ambientVideoRef.current;

    if (mainVideo && ambientVideo) {
      if (isPlaying) {
        mainVideo.pause();
        ambientVideo.pause();
      } else {
        mainVideo.play().catch(err => console.log(err));
        ambientVideo.play().catch(err => console.log(err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Handle mute/unmute
  const toggleMute = (e) => {
    e.stopPropagation();
    const mainVideo = mainVideoRef.current;
    const ambientVideo = ambientVideoRef.current;

    if (mainVideo && ambientVideo) {
      mainVideo.muted = !isMuted;
      ambientVideo.muted = true; // Ambient always muted
      setIsMuted(!isMuted);
      if (showSoundHint) setShowSoundHint(false);
    }
  };

  // Auto-hide sound hint
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSoundHint(false);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <section ref={heroRef} className="hero-section" id="home">
      {/* 1. Dual Fullscreen Video Layers */}
      <div className="video-wrapper">
        <video
          ref={ambientVideoRef}
          className="video-ambient"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/intro.mp4" type="video/mp4" />
        </video>
        
        <video
          ref={mainVideoRef}
          className="video-foreground-fullscreen"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/intro.mp4" type="video/mp4" />
        </video>
      </div>

      {/* 2. Overlays */}
      <div className="overlay-vignette-fullscreen" />
      <div className="overlay-bottom-fullscreen" />

      {/* 4. Layout Structure */}
      <div className="hero-fullscreen-layout">
        
        {/* Top Navbar */}
        <header className="hero-top-navbar">
          <ul className="hero-nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className="hero-nav-btn"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <a
            href="mailto:sgobbarakallu@gmail.com"
            className="hero-email-me-btn"
          >
            Email me
          </a>
        </header>

        {/* Center Main Text */}
        <div className="hero-center-content">
          <p className="hero-tagline-minimal">Portfolio · 2026</p>
          
          <h1 className="hero-name-fullscreen">
            Surendra G
          </h1>
          
          <p className="hero-subtitle-minimal">
            Developer · Designer · Full Stack Web Developer
          </p>
        </div>

        {/* Bottom Bar Controls */}
        <div className="hero-bottom-bar">
          {/* Scroll Indicator */}
          <button
            onClick={() => scrollToSection('about')}
            className="hero-scroll-btn"
            aria-label="Scroll to next section"
          >
            <span className="hero-scroll-text">Scroll</span>
            <div className="hero-scroll-line-container">
              <span className="hero-scroll-line-fill" />
            </div>
          </button>

          {/* Sound Controls */}
          <div className="hero-sound-controls">
            {showSoundHint && (
              <span className="hero-tap-sound-label">
                Tap for sound
              </span>
            )}
            
            <button
              onClick={toggleMute}
              className="hero-media-btn"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>

            <button
              onClick={togglePlay}
              className="hero-media-btn"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
