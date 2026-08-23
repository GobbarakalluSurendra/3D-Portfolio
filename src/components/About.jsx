import React, { useEffect, useRef } from 'react';
import './About.css';

const ABOUT_TEXT =
"I'm a Computer Science and Engineering(Data Science) student at RGMCET and an AI Full Stack Web Developer Intern at Brillon AI Technologies. I specialize in building modern, responsive, and scalable web applications using cutting-edge technologies. With a strong interest in full-stack development and AI-powered solutions, I enjoy transforming ideas into impactful digital products that deliver exceptional user experiences.";
const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current.querySelectorAll('.fade-in');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      label: 'Languages',
      items: ['C Language', 'Java', 'Python', 'JavaScript'],
    },
    {
      label: 'Frontend Technologies',
      items: ['HTML5', 'CSS3 / SCSS', 'ReactJS', 'Responsive Design'],
    },
    {
      label: 'Backend Technologies',
      items: ['NodeJS', 'MongoDB', 'ExpressJS', 'PHP / SQL'],
    },
    {
      label: 'Tools & Competencies',
      items: ['Git & GitHub', 'VS Code IDE', 'REST Web APIs', 'Problem Solving'],
    },
  ];

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      {/* Corner decorative 3D images (The symbols) */}
      <div className="corner-image top-left fade-in">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt=""
          loading="lazy"
          draggable={false}
        />
      </div>

      <div className="corner-image bottom-left fade-in">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt=""
          loading="lazy"
          draggable={false}
        />
      </div>

      <div className="corner-image top-right fade-in">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt=""
          loading="lazy"
          draggable={false}
        />
      </div>

      <div className="corner-image bottom-right fade-in">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt=""
          loading="lazy"
          draggable={false}
        />
      </div>

      {/* Center content */}
      <div className="about-content">
        <h2 className="about-heading fade-in uppercase-heading">
          About me
        </h2>

        <div className="about-details">
          <p className="about-text fade-in">
            {ABOUT_TEXT}
          </p>

          {/* Skills */}
          <div className="skills-container fade-in">
            <div className="skills-list">
              {skills.map((group) => (
                <div key={group.label} className="skill-group">
                  <span className="skill-label">
                    {group.label}
                  </span>
                  <div className="skill-items">
                    {group.items.map((item) => (
                      <span key={item} className="skill-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="fade-in">
            <a href="#contact" className="contact-button">
              Contact me <span className="arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
