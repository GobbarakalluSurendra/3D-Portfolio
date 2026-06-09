import React, { useRef, useEffect } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Projects.css';

const projectsData = [
  {
    number: '01',
    category: 'Flutter · PHP · MySQL',
    name: 'Attendance Management System',
    description: 'A student attendance tracking system built with Flutter, PHP, and MySQL.',
    liveUrl: 'https://edutrack.infinityfreeapp.com/edutrack/index.php',
    githubUrl: 'https://github.com/GobbarakalluSurendra/AMS',
    col1Image1: '/AMS3.png',
    col1Image2: '/AMS1.png',
    col2Image: '/AMS.png'
  },
  {
    number: '02',
    category: 'NLP · React · Education',
    name: 'NLP Virtual Lab',
    description: 'Interactive NLP experiments and learning platform for students.',
    liveUrl: 'https://nlp-virtual-lab1.vercel.app/',
    githubUrl: 'https://github.com/GobbarakalluSurendra/NLP-Virtual-Lab',
    col1Image1: '/NLP3.png',
    col1Image2: '/NLP2.png',
    col2Image: '/NLP.png'
  },
  {
    number: '03',
    category: 'Full Stack · Student Community',
    name: 'Student Clubs Hub',
    description: 'A platform for managing college clubs, events, and student activities.',
    liveUrl: 'https://studentclubhub.netlify.app/',
    githubUrl: 'https://github.com/GobbarakalluSurendra/Student_Clubs',
    col1Image1: '/club2.png',
    col1Image2: '/club1.png',
    col2Image: '/club.png',
  },
  {
    number: '04',
    category: 'JavaScript · Game Development',
    name: 'Running Game',
    description: 'A browser-based endless runner game with scoring and obstacle mechanics.',
    liveUrl: 'https://black-cati.netlify.app/',
    githubUrl: 'https://github.com/GobbarakalluSurendra/Running-Game1',
    col1Image1: '/CRG2.png',
    col1Image2: '/CRG.png',
    col2Image: '/CRG1.png'
  },
  {
    number: '05',
    category: 'Frontend · Business Website',
    name: 'Brillon Website',
    description: 'A modern corporate website developed during my internship at Brillon AI Technologies.',
    liveUrl: 'https://brillon.netlify.app/',
    githubUrl: 'https://github.com/GobbarakalluSurendra/Brillon_Webiste/tree/Fourth_Version',
    col1Image1: '/Brillon1.png',
    col1Image2: '/Brillon2.png',
    col2Image: '/Brillon.png'
  },
  // {
  //   number: '06',
  //   category: 'Full Stack · Freelancing Platform',
  //   name: 'Freelancing Platform',
  //   description: 'An ongoing platform connecting clients and freelancers for project collaboration.',
  //   liveUrl: '#',
  //   githubUrl: 'https://github.com/GobbarakalluSurendra/Freelancing',
  //   col1Image1: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=600&h=400&fit=crop',
  //   col1Image2: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
  //   col2Image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800&h=800&fit=crop'
  // }
];

const ProjectCard = ({ project, index, total }) => {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className="project-sticky-wrapper"
      style={{ top: `${96 + index * 28}px` }}
    >
      <motion.article 
        style={{ scale }}
        className="project-card"
      >
        <div className="project-card-top">
          <div className="project-card-meta">
            <div className="project-number">{project.number}</div>
            <div className="project-titles">
              <span className="project-category">{project.category}</span>
              <h3 className="project-name">{project.name}</h3>
            </div>
          </div>
          <div className="project-link-wrapper" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="github-btn">
              <Github size={18} />
              <span>SOURCE</span>
            </a>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="live-btn">
              <span>LIVE PROJECT</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="project-card-bottom">
          <div className="project-images-left">
            <div className="project-img-wrapper small-top">
              <img src={project.col1Image1} alt="preview" loading="lazy" draggable={false} />
            </div>
            <div className="project-img-wrapper small-bottom">
              <img src={project.col1Image2} alt="preview" loading="lazy" draggable={false} />
            </div>
          </div>
          <div className="project-img-wrapper large-right">
            <img src={project.col2Image} alt="preview" loading="lazy" draggable={false} />
          </div>
        </div>
      </motion.article>
    </div>
  );
};

const Projects = () => {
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
      const heading = sectionRef.current.querySelector('.fade-in-up');
      if (heading) observer.observe(heading);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="projects-section" ref={sectionRef}>
      <div className="fade-in-up projects-heading-wrapper">
        <h2 className="projects-heading">Project</h2>
      </div>

      <div className="projects-container">
        {projectsData.map((project, idx) => (
          <ProjectCard 
            key={project.number} 
            project={project} 
            index={idx} 
            total={projectsData.length} 
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
