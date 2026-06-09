import React from 'react';
import { Mail, MessageCircle, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import FadeIn from './FadeIn';
import './Contact.css';

const CONTACT_METHODS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'sgobbarakallu@gmail.com',
    href: 'mailto:sgobbarakallu@gmail.com',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 93470 40429',
    href: 'https://wa.me/919347040429',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'in/gobbarakallu-surendra',
    href: 'https://www.linkedin.com/in/gobbarakallusurendra/',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: '@GobbarakalluSurendra',
    href: 'https://github.com/GobbarakalluSurendra',
  },
];

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      {/* Heading */}
      <FadeIn y={40}>
        <h2 className="contact-heading">Get in touch</h2>
      </FadeIn>

      <FadeIn delay={0.15} y={20}>
        <p className="contact-subtitle">
          Pick whichever channel suits you
        </p>
      </FadeIn>

      {/* Contact cards */}
      <div className="contact-cards-container">
        {CONTACT_METHODS.map((method, i) => {
          const Icon = method.icon;
          const isExternal = method.href.startsWith('http');

          return (
            <FadeIn key={method.label} delay={i * 0.1} y={30} className="contact-card-wrapper">
              <a
                href={method.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="contact-card group"
              >
                <div className="contact-card-top">
                  <div className="contact-icon-wrapper">
                    <Icon className="contact-icon" size={22} strokeWidth={1.5} />
                  </div>
                  <ArrowUpRight className="contact-arrow" size={22} strokeWidth={1.5} />
                </div>

                <div className="contact-card-bottom">
                  <span className="contact-label">{method.label}</span>
                  <span className="contact-value">{method.value}</span>
                </div>
              </a>
            </FadeIn>
          );
        })}
      </div>

      {/* Footer line */}
      <FadeIn delay={0.4} y={20}>
        <div className="footer-line">
          <span className="footer-text">
            © {new Date().getFullYear()} Surendra G
          </span>
          <span className="footer-text">
            Designed & built in India
          </span>
        </div>
      </FadeIn>
    </section>
  );
};

export default Contact;
