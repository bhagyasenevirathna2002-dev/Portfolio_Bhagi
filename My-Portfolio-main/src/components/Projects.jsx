import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';

import artGalleryEcomImg from '../assets/art_gallery_ecom.png';
import libraryManagementImg from '../assets/library_management.png';
import shopBillImg from '../assets/shop_bill.png';
import hospitalManagementImg from '../assets/hospital_management.png';
import artGalleryImg from '../assets/art_gallery.png';

function Projects({ theme = 'pink' }) {
  const sectionRef = useRef(null);
  const [isTitleVisible, setIsTitleVisible] = useState(false);
  const [visibleIndexes, setVisibleIndexes] = useState([]);

  const gradientText = theme === 'pink' ? 'from-pink-400 via-rose-400 to-fuchsia-400' : 'from-sky-400 via-cyan-400 to-emerald-400';
  const gradientBorder = theme === 'pink' ? 'from-pink-400 to-fuchsia-400' : 'from-sky-400 to-emerald-400';

  const projects = [
    {
      title: 'Ecommerce Platform Art Gallery Website',
      description: 'Using HTML, CSS, JavaScript, PHP, and MySQL, an online art gallery system was created with the ability to browse artworks, view details, and place orders. A user-friendly interface and database integration were put in place for a seamless art buying experience.',
      image: artGalleryEcomImg,
      link: 'https://github.com/BHAGYA200312-ENG',
      category: 'Web Application',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      date: 'Apr 2026 - Aug 2026',
    },
    {
      title: 'Library Management System',
      description: 'Java Library Management System: Using Java, a library management system was created to effectively handle member information, book issuance, returns, and book records. The system aids in keeping accurate records, tracking available books, and organizing library operations.',
      image: libraryManagementImg,
      link: 'https://github.com/BHAGYA200312-ENG',
      category: 'Desktop Application',
      tech: ['Java', 'MySQL', 'OOP', 'GUI'],
      date: 'Feb 2026',
    },
    {
      title: 'Shop Bill Generating System',
      description: 'Shop Bill Generating System (Visual Basic): Using Visual Basic (VB), a Shop Bill Generating System was created to automate billing procedures, compute totals precisely, handle product data, and produce customer invoices effectively.',
      image: shopBillImg,
      link: 'https://github.com/BHAGYA200312-ENG',
      category: 'Desktop Application',
      tech: ['Visual Basic', 'MySQL', 'Database', 'GUI'],
      date: 'June 2025',
    },
    {
      title: 'Hospital Management System',
      description: 'To effectively manage patient records, appointments, doctor information, and hospital operations, a Hospital Management System was created using HTML, CSS, PHP, and MySQL. The system\'s user-friendly interface and database integration make it simple to store and retrieve data.',
      image: hospitalManagementImg,
      link: 'https://github.com/BHAGYA200312-ENG',
      category: 'Web Application',
      tech: ['HTML', 'CSS', 'PHP', 'MySQL'],
      date: 'Feb 2025 - June 2025',
    },
    {
      title: 'Art Gallery Website',
      description: 'Art Gallery Website Development: Using HTML, CSS, PHP, and Visual Studio Code, a responsive art gallery website was created to display artwork with an eye-catching and intuitive user interface. Improved knowledge of server-side programming and UI design.',
      image: artGalleryImg,
      link: 'https://github.com/BHAGYA200312-ENG',
      category: 'Web Application',
      tech: ['HTML', 'CSS', 'PHP', 'VS Code'],
      date: 'Aug 2024 - Nov 2024',
    },
  ];

  useEffect(() => {
    const titleObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsTitleVisible(true);
        } else {
          setIsTitleVisible(false);
        }
      },
      { threshold: 0.2, once: false }
    );

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.dataset.index);
          if (entry.isIntersecting) {
            setVisibleIndexes((prev) => {
              if (!prev.includes(index)) return [...prev, index];
              return prev;
            });
          } else {
            setVisibleIndexes((prev) => prev.filter((i) => i !== index));
          }
        });
      },
      { threshold: 0.2, once: false }
    );

    const section = sectionRef.current;
    const cards = document.querySelectorAll('.project-card');

    if (section) titleObserver.observe(section.querySelector('#projects-title'));
    cards.forEach((card) => cardObserver.observe(card));

    return () => {
      titleObserver.disconnect();
      cardObserver.disconnect();
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 md:py-24 min-h-screen bg-black text-white overflow-hidden"
    >
      {/* Background gradient lights */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-90"
        style={{
          background: theme === 'pink'
            ? 'radial-gradient(1200px 600px at 15% 20%, rgba(244, 114, 182, 0.15), transparent 60%), radial-gradient(900px 500px at 85% 80%, rgba(232, 121, 249, 0.13), transparent 60%)'
            : 'radial-gradient(1200px 600px at 15% 20%, rgba(99, 179, 237, 0.14), transparent 60%), radial-gradient(900px 500px at 85% 80%, rgba(45, 212, 191, 0.12), transparent 60%)',
        }}
      />

      {/* Content wrapper above background */}
      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        <div className={`text-center mb-16 transition-all duration-600 ease-out ${
              isTitleVisible
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-6 scale-90'}`}>
          <h2
            id="projects-title"
            className={`text-5xl sm:text-6xl font-extrabold pb-3 tracking-tight bg-gradient-to-r ${gradientText} bg-clip-text text-transparent`}
          >
            Projects
          </h2>
          <div
            className={`h-1 w-24 bg-gradient-to-r ${gradientBorder} mx-auto mt-3`}
          />
          <p
            className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            A collection of projects that showcase my skills and experience.
          </p>
        </div>

        {/* Project Cards */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          {projects.map((project, index) => {
            const isVisible = visibleIndexes.includes(index);

            return (
              <motion.div
                key={index}
                data-index={index}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={
                  isVisible
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 24, scale: 0.98 }
                }
                whileHover={{ scale: 1.05 }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "center", willChange: "transform" }}
                className="project-card relative mb-12 flex flex-col p-6 bg-white/10 backdrop-blur-md rounded-xl overflow-hidden"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover rounded-lg"
                />
                {project.category && (
                  <div className={`absolute top-4 right-4 bg-gradient-to-r ${gradientBorder} text-black text-xs font-bold px-3 py-1 rounded-full shadow-md`}>
                    {project.category}
                  </div>
                )}
                <h3 className="text-xl font-semibold text-white mt-6 text-left">{project.title}</h3>
                {project.date && (
                  <p className="text-gray-500 text-xs mt-1 text-left">{project.date}</p>
                )}
                <p className="text-gray-300 text-sm mt-2 text-left flex-grow">{project.description}</p>
                {project.tech && project.tech.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded">
                        +{project.tech.length - 3} more
                      </span>
                    )}
                  </div>
                )}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-4 inline-flex items-center gap-2 ${theme === 'pink' ? 'text-pink-400 hover:text-pink-300' : 'text-cyan-400 hover:text-cyan-300'} transition-colors duration-300 text-left group`}
                >
                  <Github className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-medium">Source Code</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Styles for gradient border/aura (matches Certifications card glow) */}
      <style>{`
        .project-card {
          background:
            linear-gradient(#0b0b0b, #0b0b0b) padding-box,
            ${theme === 'pink' ? 'linear-gradient(90deg, rgba(244,114,182,0.85), rgba(232,121,249,0.85))' : 'linear-gradient(90deg, rgba(56,189,248,0.75), rgba(16,185,129,0.75))'} border-box;
          border: 1.5px solid transparent;
          border-radius: 16px;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          transition:
            box-shadow .5s ease,
            border-color .45s ease,
            filter .5s ease;
        }
        .project-card:hover {
          box-shadow:
            ${theme === 'pink'
              ? '0 20px 65px rgba(244,114,182,0.35), 0 12px 38px rgba(232,121,249,0.28), 0 5px 10px rgba(0,0,0,0.4)'
              : '0 20px 65px rgba(56,189,248,0.28), 0 12px 38px rgba(16,185,129,0.22), 0 5px 10px rgba(0,0,0,0.4)'};
          filter: brightness(1.08);
        }
      `}</style>
    </section>
  );
}

export default Projects;