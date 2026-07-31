import React, { useEffect, useMemo, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";

import uomLogo from '../assets/UOM_Logo.png';
import sliateLogo from '../assets/SLIATE_LOGO.png';
import rajarataLogo from '../assets/Rajarata_logo.png';
import sscLogo from '../assets/SSC_logo.png';

export default function Certifications({ items, theme = 'pink' }) {
  const containerRef = useRef(null);
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  useInView(containerRef, { once: true, margin: "-20% 0px -20% 0px" });
  
  const gradientText = theme === 'pink' ? 'from-pink-400 via-rose-400 to-fuchsia-400' : 'from-sky-400 via-cyan-400 to-emerald-400';
  const gradientBorder = theme === 'pink' ? 'from-pink-400 to-fuchsia-400' : 'from-sky-400 to-emerald-400';

  // Track title visibility (same as Projects)
  const isTitleInView = useInView(titleRef, { 
    once: false, 
    amount: 0.2 
  });

  const certifications = useMemo(
    () =>
      items ?? [
        {
          title: "Python for Beginners",
          org: "University of Moratuwa",
          year: "Issued Jul 2026",
          credentialId: "NZSKO33dUcI",
          image: uomLogo,
          link: "#",
        },
        {
          title: "Web Design for Beginners",
          org: "University of Moratuwa",
          year: "Issued Jul 2026",
          credentialId: "HzXui92Tac",
          image: uomLogo,
          link: "#",
        },
        {
          title: "Front-End Web Development",
          org: "University of Moratuwa",
          year: "Issued Jul 2026",
          credentialId: "kImhjksVEbs",
          image: uomLogo,
          link: "#",
        },
      ],
    [items]
  );

  // Deduplicate institutions for marquee
  const uniqueInstitutions = useMemo(() => {
    const list = [
      ...certifications,
      { org: "SLIATE - DEHIWALA", image: sliateLogo },
      { org: "Rajarata University Of Sri Lanka", image: rajarataLogo },
      { org: "Sri Sumangala National College Wariyapola", image: sscLogo },
    ];
    const seen = new Set();
    return list.filter((item) => {
      if (!item.org || seen.has(item.org)) return false;
      seen.add(item.org);
      return true;
    });
  }, [certifications]);

  // Scroll progress bar
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const progressOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative min-h-screen bg-black text-white overflow-hidden py-24 px-4 sm:px-6"
    >
      {/* Background gradient lights */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-90"
        style={{
          background: theme === 'pink'
            ? "radial-gradient(1200px 600px at 15% 20%, rgba(244, 114, 182, 0.15), transparent 60%), radial-gradient(900px 500px at 85% 80%, rgba(232, 121, 249, 0.13), transparent 60%)"
            : "radial-gradient(1200px 600px at 15% 20%, rgba(99, 179, 237, 0.14), transparent 60%), radial-gradient(900px 500px at 85% 80%, rgba(45, 212, 191, 0.12), transparent 60%)",
        }}
      />

      <div ref={containerRef} className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Title with scroll animation (matching Projects) */}
        <div 
          ref={titleRef}
          className={`text-center transition-all duration-600 ease-out ${
            isTitleInView
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-6 scale-90'
          }`}
        >
          <h2 className={`text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r ${gradientText} bg-clip-text text-transparent pb-3`}>
            Certifications
          </h2>
          <div className={`h-1 w-24 bg-gradient-to-r ${gradientBorder} mx-auto`} />
          <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto">
            Industry-recognized credentials showcasing my skills and dedication.
          </p>
        </div>

        {/* Certification Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {certifications.map((cert, idx) => (
            <CertCard cert={cert} idx={idx} key={cert.title} theme={theme} />
          ))}
        </div>

        {/* Scrolling badge marquee - Unique Institutions Only */}
        <div className="relative w-full overflow-hidden pt-6">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent pointer-events-none z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent pointer-events-none z-10" />
          <motion.div
            aria-hidden
            className="flex gap-16 items-center whitespace-nowrap will-change-transform"
            animate={{ x: [0, -800] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 22 }}
          >
            {uniqueInstitutions.concat(uniqueInstitutions, uniqueInstitutions).map((c, i) => (
              <div key={i} className="flex items-center gap-3 opacity-80 shrink-0">
                <img src={c.image} alt={c.org} className="h-8 w-8 rounded-sm object-contain" />
                <span className="text-sm font-medium text-gray-300">{c.org}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Styles (no CSS transform on hover; glow + shine kept) */}
      <style>{`
        .card-glow {
          background: linear-gradient(#0b0b0b, #0b0b0b) padding-box,
                      ${theme === 'pink' ? 'linear-gradient(90deg, rgba(244,114,182,0.85), rgba(232,121,249,0.85))' : 'linear-gradient(90deg, rgba(56,189,248,0.75), rgba(16,185,129,0.75))'} border-box;
          border: 1.5px solid transparent;
          border-radius: 24px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.35);
          position: relative;
          isolation: isolate;
          overflow: hidden;
          transition:
            box-shadow .5s ease,
            border-color .45s ease,
            filter .5s ease;
        }
        .card-glow:before {
          content: "";
          position: absolute;
          inset: -1px;
          background:
            ${theme === 'pink'
              ? 'radial-gradient(800px 180px at var(--sx, 10%) -20%, rgba(244,114,182,.35), transparent 35%), radial-gradient(520px 140px at var(--sx, 90%) 120%, rgba(232,121,249,.30), transparent 35%)'
              : 'radial-gradient(800px 180px at var(--sx, 10%) -20%, rgba(56,189,248,.28), transparent 35%), radial-gradient(520px 140px at var(--sx, 90%) 120%, rgba(16,185,129,.24), transparent 35%)'};
          opacity: var(--so, 0);
          transition: opacity .35s ease;
          pointer-events: none;
        }
        .card-glow:after {
          content: "";
          position: absolute;
          inset: -8px;
          border-radius: 28px;
          background:
            ${theme === 'pink'
              ? 'radial-gradient(60% 60% at 50% 0%, rgba(244,114,182,.40), transparent 70%), radial-gradient(55% 55% at 80% 100%, rgba(232,121,249,.35), transparent 70%)'
              : 'radial-gradient(60% 60% at 50% 0%, rgba(56,189,248,.35), transparent 70%), radial-gradient(55% 55% at 80% 100%, rgba(16,185,129,.30), transparent 70%)'};
          filter: blur(28px);
          opacity: 0;
          transition: opacity .45s ease;
          pointer-events: none;
        }
        .card-glow:hover {
          box-shadow:
            ${theme === 'pink'
              ? '0 20px 65px rgba(244,114,182,0.35), 0 12px 38px rgba(232,121,249,0.28), 0 5px 10px rgba(0,0,0,0.4)'
              : '0 20px 65px rgba(56,189,248,0.28), 0 12px 38px rgba(16,185,129,0.22), 0 5px 10px rgba(0,0,0,0.4)'};
          filter: brightness(1.08);
        }
        .card-glow:hover:before,
        .card-glow:hover:after {
          opacity: 1;
        }

        .img-wrap {
          position: relative;
          overflow: hidden;
          border-radius: 0.75rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          transform: translateZ(0);
        }
        .shine-img {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0;
          background: linear-gradient(120deg, transparent 0%, rgba(255,255,255,.28) 45%, transparent 60%);
          transform: translateX(-120%);
        }
        .img-wrap:hover .shine-img { animation: shine 1.05s ease forwards; opacity: 1; }
        @keyframes shine { to { transform: translateX(120%); } }

        .img-zoom { transition: transform .5s cubic-bezier(.22,1,.36,1); will-change: transform; }
        .card-glow:hover .img-zoom { transform: scale(1.06); }
      `}</style>
    </section>
  );
}

// ✅ Single Certification Card
function CertCard({ cert, idx }) {
  const cardRef = useRef(null);
  useInView(cardRef, { once: true, margin: "-10% 0px -10% 0px" });

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      el.style.setProperty("--sx", `${x}%`);
      el.style.setProperty("--so", `1`);
    };
    const onLeave = () => el.style.setProperty("--so", `0`);
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{
        duration: 0.85,
        delay: idx * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformOrigin: "center", willChange: "transform" }}
      className="card-glow p-6 sm:p-8 backdrop-blur-md"
    >
      <div className="flex items-start gap-5">
        <div className="shrink-0">
          <div className="img-wrap h-20 w-20 sm:h-24 sm:w-24">
            <img
              src={cert.image}
              alt={`${cert.org} badge`}
              className="img-zoom h-full w-full object-contain"
              loading="lazy"
            />
            <span className="shine-img" />
          </div>
        </div>

        <div className="min-w-0">
          <h3 className="text-lg sm:text-xl font-semibold leading-tight text-white/95">
            {cert.title}
          </h3>
          <p className="text-sm text-gray-400 mt-1">{cert.org}</p>
          <p className="text-sm text-gray-500 mt-1">{cert.year}</p>
          {cert.credentialId && (
            <p className="text-xs text-gray-500 mt-1">
              Credential ID: <span className="text-gray-300">{cert.credentialId}</span>
            </p>
          )}

          <div className="mt-4">
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gradient relative overflow-hidden rounded-full px-5 py-2 text-sm font-semibold text-white border-2 border-transparent bg-clip-padding hover:scale-[1.03] transition-all duration-500 inline-flex items-center gap-2"
            >
              <span className="relative z-10">View credential</span>
              <ExternalLink size={16} className="opacity-80" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}