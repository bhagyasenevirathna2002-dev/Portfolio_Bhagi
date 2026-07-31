import React, { useState, useEffect } from 'react';
import Profile from './components/Profile';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Education from './components/Education';
import { FaBars, FaTimes } from 'react-icons/fa';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'pink');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'pink' ? 'cyan' : 'pink';
    setTheme(nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  };

  const gradientTextClass = theme === 'pink'
    ? 'from-pink-400 via-rose-400 to-fuchsia-400'
    : 'from-sky-400 via-cyan-400 to-emerald-400';

  const gradientBorderClass = theme === 'pink'
    ? 'from-pink-400 to-fuchsia-400'
    : 'from-sky-400 to-emerald-400';

  return (
    <div className={`bg-black text-white min-h-screen overflow-x-hidden ${theme === 'pink' ? 'theme-pink' : 'theme-cyan'}`}>
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? theme === 'pink'
              ? 'bg-black/70 backdrop-blur-md border-b border-pink-900/30 shadow-[0_0_30px_rgba(244,114,182,0.2)] py-3'
              : 'bg-black/70 backdrop-blur-md border-b border-cyan-800/30 shadow-[0_0_30px_rgba(45,212,191,0.15)] py-3'
            : 'bg-gradient-to-b from-black/70 to-transparent py-5'
        }`}
      >
        <nav className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <h1 className={`text-2xl font-extrabold tracking-tight bg-gradient-to-r ${gradientTextClass} bg-clip-text text-transparent`}>
              BS
            </h1>

            {/* Icon-Only Theme Toggle Button placed right between BS logo and nav tabs */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer border border-white/20 bg-white/10 hover:bg-white/20"
              style={{
                boxShadow: theme === 'pink' ? '0 0 14px rgba(244,114,182,0.6)' : '0 0 14px rgba(56,189,248,0.5)',
              }}
              title={theme === 'pink' ? 'Switch to Cyber Cyan Theme' : 'Switch to Cute Pink Theme'}
              aria-label="Toggle Theme"
            >
              <span className="text-base select-none">{theme === 'pink' ? '🌸' : '🌌'}</span>
            </button>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 items-center">
            {['Profile', 'Skills', 'Certifications', 'Education', 'Projects'].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="font-semibold text-gray-300 hover:text-white transition-colors duration-300 relative group"
                >
                  {item}
                  <span className={`absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r ${gradientBorderClass} transition-all duration-300 group-hover:w-full`}></span>
                </a>
              </li>
            ))}

            <li>
              <a
                href="#contact"
                className="btn-outline-gradient px-6 py-2 rounded-full font-bold transition-all duration-500 hover:scale-105"
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMobileMenu} aria-label="Toggle Navigation Menu">
              {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <ul className="md:hidden flex flex-col items-center space-y-4 mt-4 pb-4 border-t border-gray-800 bg-black/90 backdrop-blur-md">
            {['Profile', 'Skills', 'Certifications', 'Education', 'Projects'].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className={`hover:${theme === 'pink' ? 'text-pink-300' : 'text-cyan-300'} transition-colors duration-300 font-semibold text-lg`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="btn-outline-gradient px-6 py-2 rounded-full font-bold transition-all duration-500 hover:scale-105"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
            </li>
          </ul>
        )}
      </header>

      {/* Main Content */}
      <main>
        <Profile theme={theme} />
        <Skills theme={theme} />
        <Certifications theme={theme} />
        <Education theme={theme} />
        <Projects theme={theme} />
        <Contact theme={theme} />
      </main>

      {/* Footer */}
      <footer className="relative bg-gradient-to-t from-gray-900 to-black text-center py-12 border-t border-gray-800 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '30px 30px',
            }}
          ></div>
        </div>
        <div className="relative z-10 space-y-4">
          <p className="text-gray-400 font-extrabold">
            &copy; 2026 Bhagya Senavirathna. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Dynamic Gradient Button Style */}
      <style>{`
        .btn-outline-gradient {
          background: linear-gradient(#000, #000) padding-box,
                      ${theme === 'pink' ? 'linear-gradient(90deg, #f472b6, #e879f9)' : 'linear-gradient(90deg, #38bdf8, #10b981)'} border-box;
          border-radius: 9999px;
          border: 2px solid transparent;
          color: white;
          position: relative;
          transition: all 0.4s ease;
        }
        .btn-outline-gradient:hover {
          background: ${theme === 'pink' ? 'linear-gradient(90deg, #f472b6, #e879f9)' : 'linear-gradient(90deg, #38bdf8, #10b981)'};
          color: #000;
          box-shadow: 0 0 20px ${theme === 'pink' ? 'rgba(244, 114, 182, 0.5)' : 'rgba(56, 189, 248, 0.4)'};
        }
      `}</style>
    </div>
  );
}

export default App;
