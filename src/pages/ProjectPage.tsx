import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ArrowLeft,
  Github,
  Globe,
  Calendar,
  Layers,
  Lightbulb,
  Wrench,
  CheckCircle2
} from "lucide-react";
import { getProjectBySlug, projects } from "../data/projects";
import proj1Img from '../assets/images/regenerated_image_1779527125445.png';
import proj2Img from '../assets/images/regenerated_image_1779527128713.png';
import proj3Img from '../assets/images/regenerated_image_1779526938706.png';
import proj4Img from '../assets/images/regenerated_image_1779527148841.png';
import origynImg from '../assets/images/Origyn.jpeg';

const projectImages: Record<string, string> = {
  'lpu-events': proj1Img,
  'campuslink': proj2Img,
  'citizen-portal-spa': proj3Img,
  'ai-roadmap': proj4Img,
  'dbms-logic': origynImg,
};

// Color accents for tech cards
const getTechColor = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('react')) return { bg: 'rgba(56,189,248,0.08)', border: 'rgba(56,189,248,0.2)', text: 'text-sky-400' };
  if (n.includes('typescript')) return { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)', text: 'text-blue-400' };
  if (n.includes('vite')) return { bg: 'rgba(192,132,252,0.08)', border: 'rgba(192,132,252,0.2)', text: 'text-fuchsia-400' };
  if (n.includes('python')) return { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)', text: 'text-blue-400' };
  if (n.includes('javascript')) return { bg: 'rgba(250,204,21,0.08)', border: 'rgba(250,204,21,0.2)', text: 'text-yellow-400' };
  if (n.includes('sql') || n.includes('dbms')) return { bg: 'rgba(52,211,153,0.08)', border: 'rgba(52,211,153,0.2)', text: 'text-emerald-400' };
  if (n.includes('c') && !n.includes('css')) return { bg: 'rgba(168,85,247,0.08)', border: 'rgba(168,85,247,0.2)', text: 'text-purple-400' };
  if (n.includes('html') || n.includes('css')) return { bg: 'rgba(249,115,22,0.08)', border: 'rgba(249,115,22,0.2)', text: 'text-orange-400' };
  return { bg: 'rgba(255,255,255,0.03)', border: 'rgba(255,255,255,0.08)', text: 'text-white/80' };
};

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = slug ? getProjectBySlug(slug) : undefined;

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
        <Helmet>
          <title>Project Not Found | Ansh Singh</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <h1 className="font-heading italic text-5xl mb-4">404</h1>
        <p className="text-white/60 font-body mb-8">Project not found.</p>
        <Link
          to="/"
          className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium text-white flex items-center gap-2 hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
      </div>
    );
  }

  // Find adjacent projects for navigation
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const fadeInUp = {
    initial: { opacity: 0, y: 20, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.6, ease: "easeOut" },
  };

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.seoDescription,
    url: project.live || `https://anshsingh.dev/projects/${project.slug}`,
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    author: {
      "@type": "Person",
      name: "Ansh Singh",
      url: "https://anshsingh.dev/",
    },
    ...(project.live && { installUrl: project.live }),
    ...(project.github && {
      codeRepository: project.github,
    }),
    datePublished: `${project.year}-01-01`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://anshsingh.dev/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: "https://anshsingh.dev/#archives",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `https://anshsingh.dev/projects/${project.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20">
      <Helmet>
        <title>{project.seoTitle}</title>
        <meta name="description" content={project.seoDescription} />
        <meta name="keywords" content={project.seoKeywords.join(", ")} />
        <meta name="author" content="Ansh Singh" />
        <link
          rel="canonical"
          href={`https://anshsingh.dev/projects/${project.slug}`}
        />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={project.seoTitle} />
        <meta property="og:description" content={project.seoDescription} />
        <meta
          property="og:url"
          content={`https://anshsingh.dev/projects/${project.slug}`}
        />
        <meta
          property="og:image"
          content={`https://anshsingh.dev/android-chrome-512x512.png`}
        />
        <meta property="og:site_name" content="Ansh Singh — Portfolio" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={project.seoTitle} />
        <meta name="twitter:description" content={project.seoDescription} />
        <script type="application/ld+json">
          {JSON.stringify(projectSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>

      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-15"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,255,255,0.1) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Sticky Top Navigation */}
        <header className="fixed top-4 left-0 right-0 z-50 px-6 sm:px-8 lg:px-16 flex items-center justify-between pointer-events-none">
          <Link
            to="/"
            className="w-12 h-12 liquid-glass flex items-center justify-center pointer-events-auto cursor-pointer group rounded-full"
            aria-label="Back to Portfolio Home"
          >
            <ArrowLeft className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />
          </Link>

          <div className="liquid-glass px-4 py-2 rounded-full pointer-events-auto flex items-center gap-3">
            <span className="text-xs font-mono text-white/40 uppercase">
              {project.id}
            </span>
            <span className="text-xs text-white/20">/</span>
            <span className="text-xs font-medium text-white/90 truncate max-w-[140px] sm:max-w-[240px]">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 liquid-glass flex items-center justify-center rounded-full text-white/80 hover:text-white transition-colors"
                aria-label="View source code on GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            )}
          </div>
        </header>

        {/* Hero Section */}
        <section className="pt-32 sm:pt-40 pb-16 px-6 sm:px-8 md:px-16 lg:px-20 max-w-6xl mx-auto">
          <motion.div {...fadeInUp}>
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-body text-white/40 mb-6"
            >
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                to="/#archives"
                className="hover:text-white transition-colors"
              >
                Projects
              </Link>
              <span>/</span>
              <span className="text-white/80">{project.title}</span>
            </nav>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-[10px] font-mono tracking-widest bg-white/5 border border-white/10 px-3 py-1 rounded-full text-white/60 uppercase">
                {project.id}
              </span>
              <span className="text-[10px] font-mono tracking-widest bg-white/5 border border-white/10 px-3 py-1 rounded-full text-white/60 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {project.year}
              </span>
            </div>

            {/* Title & Tagline */}
            <h1 className="font-heading italic text-4xl sm:text-6xl md:text-7xl text-white tracking-[-2px] leading-[0.95] mb-4">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-white/60 font-body font-light max-w-2xl leading-relaxed mb-8">
              {project.tagline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 pb-8 border-b border-white/5">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black font-semibold text-sm px-6 py-3 rounded-full flex items-center gap-2 active:scale-95 transition-transform"
                >
                  <Globe className="w-4 h-4" /> Live Demo{" "}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-strong text-white font-medium text-sm px-6 py-3 rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors"
                >
                  <Github className="w-4 h-4" /> View Source on GitHub{" "}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </motion.div>
        </section>

        {/* Project Hero Image */}
        <section className="px-6 sm:px-8 md:px-16 lg:px-20 max-w-6xl mx-auto mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="liquid-glass rounded-3xl sm:rounded-[2rem] border border-white/10 overflow-hidden aspect-[16/9] relative"
          >
            <img
              src={projectImages[project.slug] || proj1Img}
              alt={`${project.title} Interface`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          </motion.div>
        </section>

        {/* Main Content Grid */}
        <section className="px-6 sm:px-8 md:px-16 lg:px-20 max-w-6xl mx-auto mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left: Deep Dive Content (8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-12 sm:gap-16">
              {/* Overview */}
              <div>
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest block mb-3">
                  // PROJECT OVERVIEW
                </span>
                <h2 className="font-heading italic text-3xl sm:text-4xl text-white mb-4">
                  About the Project
                </h2>
                <p className="text-base sm:text-lg text-white/70 font-body font-light leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="liquid-glass rounded-2xl p-6 border border-white/5 flex flex-col gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                    <Lightbulb className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading italic text-xl text-white">
                    The Problem
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 font-body font-light leading-relaxed">
                    {project.problem}
                  </p>
                </div>
                <div className="liquid-glass rounded-2xl p-6 border border-white/5 flex flex-col gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading italic text-xl text-white">
                    The Solution
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 font-body font-light leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div>
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest block mb-3">
                  // CAPABILITIES
                </span>
                <h2 className="font-heading italic text-3xl sm:text-4xl text-white mb-6">
                  Key Features &amp; Implementation
                </h2>
                <div className="space-y-3">
                  {project.features.map((feature, i) => (
                    <div
                      key={i}
                      className="liquid-glass rounded-xl p-4 border border-white/5 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-white/60 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-white/80 font-body font-light leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture & Engineering */}
              <div>
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest block mb-3">
                  // SYSTEM ARCHITECTURE
                </span>
                <h2 className="font-heading italic text-3xl sm:text-4xl text-white mb-4">
                  Engineering Structure
                </h2>
                <div className="liquid-glass rounded-2xl p-6 border border-white/5 flex items-start gap-4">
                  <Layers className="w-5 h-5 text-white/40 flex-shrink-0 mt-1" />
                  <p className="text-sm sm:text-base text-white/70 font-body font-light leading-relaxed">
                    {project.architecture}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Metadata Sidebar (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Tech Stack Breakdown */}
              <div className="liquid-glass rounded-2xl p-6 border border-white/5 flex flex-col gap-4">
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest">
                  Technologies Used
                </span>
                <div className="space-y-3">
                  {project.techStack.map((tech) => {
                    const color = getTechColor(tech.name);
                    return (
                      <div
                        key={tech.name}
                        className="rounded-xl p-3 border transition-colors"
                        style={{
                          backgroundColor: color.bg,
                          borderColor: color.border,
                        }}
                      >
                        <span
                          className={`text-xs font-semibold ${color.text} block mb-0.5`}
                        >
                          {tech.name}
                        </span>
                        <span className="text-[11px] text-white/50 font-body block leading-tight">
                          {tech.role}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Info */}
              <div className="liquid-glass rounded-2xl p-6 border border-white/5 flex flex-col gap-3">
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest">
                  Quick Info
                </span>
                <div className="flex items-center justify-between py-2 border-b border-white/5 text-xs">
                  <span className="text-white/40">Year</span>
                  <span className="text-white/90 font-mono">{project.year}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/5 text-xs">
                  <span className="text-white/40">Developer</span>
                  <span className="text-white/90">Ansh Singh</span>
                </div>
                <div className="flex items-center justify-between py-2 text-xs">
                  <span className="text-white/40">Institution</span>
                  <span className="text-white/90">Lovely Professional University</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Navigation (Prev / Next) */}
        <section className="border-t border-white/5 py-12 px-6 sm:px-8 md:px-16 lg:px-20 max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-4">
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="flex items-center gap-3 liquid-glass rounded-2xl px-5 py-3 hover:bg-white/[0.04] transition-colors group text-left"
              >
                <ArrowLeft className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                <div>
                  <span className="text-[10px] font-mono text-white/30 block uppercase">
                    Previous Project
                  </span>
                  <span className="text-sm font-heading italic text-white/80 group-hover:text-white transition-colors">
                    {prevProject.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="flex items-center gap-3 liquid-glass rounded-2xl px-5 py-3 hover:bg-white/[0.04] transition-colors group text-right ml-auto"
              >
                <div>
                  <span className="text-[10px] font-mono text-white/30 block uppercase">
                    Next Project
                  </span>
                  <span className="text-sm font-heading italic text-white/80 group-hover:text-white transition-colors">
                    {nextProject.title}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
              </Link>
            ) : (
              <div />
            )}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/"
              className="liquid-glass rounded-full px-6 py-3 text-sm font-medium text-white/80 inline-flex items-center gap-2 hover:bg-white/[0.04] transition-colors hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" /> View All Projects
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 sm:px-8 md:px-16 lg:px-20 border-t border-white/5 bg-white/[0.01]">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-white/40 font-body text-sm mb-4">
              Interested in connecting or collaborating?
            </p>
            <a
              href="mailto:anshsingh01337@gmail.com"
              className="text-white font-heading italic text-2xl sm:text-3xl hover:text-white/80 transition-colors"
            >
              anshsingh01337@gmail.com
            </a>
            <div className="flex items-center justify-center gap-6 mt-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/40 hover:text-white transition-colors font-body"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/40 hover:text-white transition-colors font-body"
              >
                LinkedIn
              </a>
            </div>
            <p className="text-[10px] text-white/15 font-body mt-8">
              © 2026 Ansh Singh. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
