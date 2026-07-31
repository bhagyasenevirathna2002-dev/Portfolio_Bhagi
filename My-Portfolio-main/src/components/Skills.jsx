import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiBootstrap,
  SiPython,
  SiC,
  SiAndroidstudio,
  SiAdobeillustrator,
  SiTailwindcss,
  SiFigma,
  SiPhp,
  SiFirebase,
} from 'react-icons/si';
import { FaCode, FaMicrochip, FaCogs, FaWifi, FaBrain, FaPalette, FaCube, FaProjectDiagram, FaJava } from 'react-icons/fa';

export default function Skills({ theme = 'pink' }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2, margin: '-10% 0px -10% 0px' });
  const isTitleInView = useInView(titleRef, { once: false, amount: 0.2 });

  const gradientText = theme === 'pink' ? 'from-pink-400 via-rose-400 to-fuchsia-400' : 'from-sky-400 via-cyan-400 to-emerald-400';
  const gradientBorder = theme === 'pink' ? 'from-pink-400 to-fuchsia-400' : 'from-sky-400 to-emerald-400';

  const skills = [
    // Technical Skills - Languages
    { Icon: FaJava, name: 'Java', color: '#f89820' },
    { Icon: SiPhp, name: 'PHP', color: '#777bb4' },
    { Icon: SiJavascript, name: 'C#', color: '#239120' },
    { Icon: SiHtml5, name: 'HTML', color: '#E34F26' },
    { Icon: SiCss3, name: 'CSS', color: '#1572B6' },
    { Icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },

    // Frameworks & Tools
    { Icon: SiReact, name: 'React', color: '#61DAFB' },
    { Icon: SiReact, name: 'Flutter', color: '#02569B' },
    { Icon: FaCode, name: 'VS Code', color: '#007ACC' },
    { Icon: SiGit, name: 'Git', color: '#F1502F' },
    { Icon: SiGithub, name: 'GitHub', color: '#ffffff' },

    // Databases
    { Icon: SiMysql, name: 'MySQL', color: '#4479A1' },

    // Soft Skills & Specializations
    { Icon: FaCogs, name: 'Quality Assurance', color: theme === 'pink' ? '#f472b6' : '#00d4ff' },
    { Icon: FaBrain, name: 'Problem Solving', color: '#ff6b6b' },
    { Icon: FaProjectDiagram, name: 'Software Engineering', color: theme === 'pink' ? '#e879f9' : '#38BDF8' },
    { Icon: FaCube, name: 'Business Analysis', color: '#10B981' },
  ];

  return (
    <section
      id="skills"
      className="relative py-24 bg-black text-white overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Background gradient lights */}
      <div
        className="absolute inset-0 z-0 opacity-80 animate-bgShift"
        style={{
          background: theme === 'pink'
            ? 'radial-gradient(1000px 600px at 10% 10%, rgba(244,114,182,0.08), transparent 60%), radial-gradient(800px 400px at 90% 90%, rgba(232,121,249,0.08), transparent 60%)'
            : 'radial-gradient(1000px 600px at 10% 10%, rgba(56,189,248,0.07), transparent 60%), radial-gradient(800px 400px at 90% 90%, rgba(16,185,129,0.07), transparent 60%)',
        }}
      />

      {/* Section Title with scroll animation */}
      <div
        ref={titleRef}
        className={`relative z-10 text-center mb-12 transition-all duration-600 ease-out ${
          isTitleInView
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-6 scale-90'
        }`}
      >
        <h2 className={`text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r ${gradientText} bg-clip-text text-transparent pb-3`}>
          Skills & Technologies
        </h2>
        <div className={`h-1 w-84 bg-gradient-to-r ${gradientBorder} mx-auto mt-4`} />
        <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto pt-8">
          A modern stack that merges creativity and performance.
        </p>
      </div>

      {/* Skill Cards */}
      <div
        ref={containerRef}
        className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-6xl mx-auto px-6"
      >
        {skills.map(({ Icon, name, color }, idx) => (
          <motion.div
            key={name}
            className="skill-card group relative rounded-2xl p-6 flex flex-col items-center justify-center text-center border border-white/10 bg-white/5 backdrop-blur-sm"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
            whileHover={{ scale: 1.05 }}
            transition={{
              duration: 0.85,
              delay: idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              willChange: 'transform',
              transformOrigin: 'center',
            }}
          >
            {/* Glow aura */}
            <div className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-sky-400/30 to-emerald-400/30 blur-xl"></div>

            <div
              className="text-5xl mb-4 z-10 transition-transform duration-700 group-hover:scale-125 group-hover:rotate-6"
              style={{ color }}
            >
              <Icon />
            </div>
            <p className="font-semibold text-gray-300 group-hover:text-white transition-colors duration-500 z-10">
              {name}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Background animation keyframes */}
      <style>{`
        @keyframes bgShift {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
        .animate-bgShift {
          background-size: 200% 200%;
          animation: bgShift 20s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}