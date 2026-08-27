import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Globe, Code2 } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import FadingVideo from '../components/FadingVideo';
import proj1Img from '../assets/images/regenerated_image_1779527125445.png';
import proj2Img from '../assets/images/regenerated_image_1779527128713.png';
import proj3Img from '../assets/images/regenerated_image_1779526938706.png';
import proj4Img from '../assets/images/regenerated_image_1779527148841.png';
import origynImg from '../assets/images/Origyn.jpeg';

const featuredProjects = [
  { 
    id: "PROJECT 01", 
    slug: "lpu-events", 
    title: "LPU Events", 
    year: "2025", 
    tagline: "University Event Listing & Booking Platform",
    description: "A centralized university event-listing platform designed to help students discover university events and participate in them with event browsing and participation booking functionality.", 
    github: "https://github.com/anshsingh01337", 
    image: proj1Img, 
    tech: ["React.js", "TypeScript", "Vite", "Supabase", "Tailwind CSS"] 
  },
  { 
    id: "PROJECT 02", 
    slug: "campuslink", 
    title: "CampusLink", 
    year: "2025", 
    tagline: "Campus Networking & Student Collaboration Portal",
    description: "A dedicated campus networking and student collaboration portal designed to connect peers, share resources, and streamline academic interaction across campus communities.", 
    github: "https://github.com/anshsingh01337", 
    image: proj2Img, 
    tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Web APIs"] 
  },
  { 
    id: "PROJECT 03", 
    slug: "citizen-portal-spa", 
    title: "Citizen Portal SPA", 
    year: "2025", 
    tagline: "Citizen Services & Public Information Single Page App",
    description: "A responsive Single Page Application focused on providing an accessible, streamlined citizen-facing portal experience with intuitive navigation and service access.", 
    github: "https://github.com/anshsingh01337", 
    image: proj3Img, 
    tech: ["React.js", "JavaScript", "Responsive Design", "Web APIs"] 
  },
  { 
    id: "PROJECT 04", 
    slug: "ai-roadmap", 
    title: "AI Roadmap Explorer", 
    year: "2025", 
    tagline: "Interactive Learning Pathways & Knowledge Guide",
    description: "An interactive learning portal and roadmap explorer guiding developers through core AI concepts, learning milestones, and structured programming pathways.", 
    github: "https://github.com/anshsingh01337", 
    image: proj4Img, 
    tech: ["JavaScript", "HTML5", "CSS3", "Interactive UI"] 
  },
];

const compactProjects = [
  { 
    id: "PROJECT 05", 
    slug: "dbms-logic", 
    title: "DBMS & Logic Fundamentals", 
    year: "2025", 
    tagline: "Database Management & Problem Solving Modules", 
    github: "https://github.com/anshsingh01337", 
    tech: ["Python", "SQL", "DBMS", "C Programming"], 
    image: origynImg 
  },
];

export default function ProjectsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Track active card via scroll position on mobile
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !isMobile) return;
    const handleScroll = () => {
      const scrollLeft = el.scrollLeft;
      const maxScroll = el.scrollWidth - el.offsetWidth;
      if (maxScroll > 0 && scrollLeft >= maxScroll - 10) {
        setActiveIndex(featuredProjects.length - 1);
        return;
      }
      const cardWidth = el.offsetWidth * 0.82;
      const gap = 16;
      const index = Math.round(scrollLeft / (cardWidth + gap));
      setActiveIndex(Math.min(index, featuredProjects.length - 1));
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  return (
    <section id="archives" aria-label="Featured Software Projects" className="relative py-16 sm:py-32 px-0 sm:px-8 md:px-16 lg:px-20 bg-black min-h-screen overflow-hidden">
      <FadingVideo src={import.meta.env.VITE_PROJECTS_VIDEO_URL} className="z-0" style={{ objectPosition: "center 94%", transform: "scale(1.15)" }} maxOpacity={0.28} fadeTop={22} fadeBottom={22} />
      <div className="relative z-10 container mx-auto">
        <div className="px-6 sm:px-0">
          <span className="text-sm font-body text-white/40 mb-3 sm:mb-4 block tracking-widest uppercase">// ARCHIVES</span>
          <h2 className="font-heading italic text-white text-4xl sm:text-5xl md:text-6xl tracking-[-2px] mb-8 sm:mb-16">Featured Projects</h2>
        </div>

        {/* ===================== MOBILE: Horizontal Snap Carousel ===================== */}
        <div className="md:hidden">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 px-6"
            style={{ WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' }}
          >
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="flex-shrink-0 snap-center"
                style={{ width: '85%' }}
              >
                <div className="liquid-glass rounded-2xl border border-white/5 overflow-hidden flex flex-col h-full">
                  {/* Image */}
                  <Link to={`/projects/${project.slug}`} className="block">
                    <div className="aspect-[16/10] relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="eager"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute top-3 left-3 z-10">
                        <span className="text-[9px] font-mono tracking-widest bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-white/80 border border-white/10 uppercase">
                          {project.id}
                        </span>
                      </div>
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <Link to={`/projects/${project.slug}`}>
                          <h3 className="font-heading italic text-xl text-white hover:text-white/80 transition-colors">
                            {project.title}
                          </h3>
                        </Link>
                        <span className="text-xs font-mono text-white/40">{project.year}</span>
                      </div>
                      <p className="text-xs text-white/50 font-body font-light line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((t) => (
                        <span key={t} className="liquid-glass rounded-full px-2 py-0.5 text-[9px] text-white/70 font-body">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="flex-1 liquid-glass-strong rounded-xl py-2 px-3 text-xs font-medium text-white flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                      >
                        Details <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 liquid-glass rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-colors"
                        aria-label="View source code on GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-1.5 mt-4">
            {featuredProjects.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  activeIndex === i ? 'w-5 bg-white' : 'w-1 bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* ===================== DESKTOP: Grid Layout ===================== */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-8 px-6 sm:px-0">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-60px" }}
              className="liquid-glass rounded-3xl border border-white/5 overflow-hidden flex flex-col group hover:border-white/10 transition-colors"
            >
              {/* Project Image */}
              <Link to={`/projects/${project.slug}`} className="block relative aspect-[16/9] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-[10px] font-mono tracking-widest bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white/80 border border-white/10 uppercase">
                    {project.id}
                  </span>
                </div>
                <div className="absolute top-4 right-4 z-10">
                  <span className="text-xs font-mono text-white/60 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                    {project.year}
                  </span>
                </div>
              </Link>

              {/* Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <Link to={`/projects/${project.slug}`}>
                      <h3 className="font-heading italic text-2xl sm:text-3xl text-white group-hover:text-white/90 transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                  </div>
                  <p className="text-xs text-white/40 uppercase tracking-wider font-mono mb-2">{project.tagline}</p>
                  <p className="text-sm text-white/60 font-body font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tech.map((t) => (
                    <span key={t} className="liquid-glass rounded-full px-3 py-1 text-xs text-white/70 font-body">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="flex-1 liquid-glass-strong rounded-xl py-3 px-4 text-xs font-medium text-white flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
                  >
                    View Project Details <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 liquid-glass rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-colors"
                    aria-label="View source code on GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compact Additional Project Card */}
        <div className="mt-8 px-6 sm:px-0">
          <div className="border-t border-white/5 pt-8">
            <span className="text-xs font-mono text-white/30 uppercase tracking-widest block mb-4">Core Foundations &amp; Schemas</span>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
              {compactProjects.map((p) => (
                <div key={p.id} className="liquid-glass rounded-2xl p-5 sm:p-6 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 liquid-glass rounded-xl flex items-center justify-center text-white/60 flex-shrink-0">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-white/40">{p.id}</span>
                        <h4 className="font-heading italic text-lg sm:text-xl text-white">{p.title}</h4>
                        <span className="text-xs font-mono text-white/30">({p.year})</span>
                      </div>
                      <p className="text-xs text-white/50 font-body font-light mt-0.5">{p.tagline}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="flex flex-wrap gap-1">
                      {p.tech.map((t) => (
                        <span key={t} className="liquid-glass rounded-full px-2.5 py-0.5 text-[10px] text-white/60 font-body">
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link to={`/projects/${p.slug}`} className="liquid-glass rounded-xl px-3 py-1.5 text-xs text-white/80 hover:text-white flex items-center gap-1">
                      Details <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
