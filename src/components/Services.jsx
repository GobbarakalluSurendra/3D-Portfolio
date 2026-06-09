import React, { useEffect, useRef } from 'react';
import './Services.css';

const SERVICES_DATA = [
  {
    number: '01',
    title: 'Frontend Development',
    description: 'Building responsive, performant web apps with React, JavaScript, and modern CSS — pixel-perfect on every screen.',
  },
  {
    number: '02',
    title: 'Backend',
    description: 'Architecting robust server-side applications, RESTful APIs, and scalable database solutions using Node.js, Express, and MongoDB.',
  },
  {
    number: '03',
    title: 'AI Full Stack',
    description: 'Integrating large language models and intelligent capabilities into end-to-end full stack web applications.',
  },
  {
    number: '04',
    title: 'Freelancing',
    description: 'Providing dedicated, high-quality freelance development services tailored to client needs from concept to successful deployment.',
  },
  {
    number: '05',
    title: 'UI/UX Design',
    description: 'Designing clean, intuitive interfaces that prioritize user flow, hierarchy, and visual clarity for the best digital experiences.',
  }
];

const Services = () => {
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

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('.fade-in-up');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="services-section" ref={sectionRef}>
      <div className="services-heading-wrapper fade-in-up">
        <h2 className="services-heading">Services</h2>
      </div>

      <div className="services-container">
        {SERVICES_DATA.map((service, i) => (
          <div
            key={service.number}
            className="service-row fade-in-up"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="service-number">
              {service.number}
            </div>

            <div className="service-content">
              <h3 className="service-title">
                {service.title}
                <span className="service-title-underline" />
              </h3>
              <p className="service-description">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
