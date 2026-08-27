import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Calendar, GraduationCap, Users, BookOpen, CheckCircle2, Sparkles, MapPin } from 'lucide-react';
import FadingVideo from '../components/FadingVideo';

const journeyMilestones = [
  {
    id: "MILESTONE 01",
    category: "Learning & Development",
    title: "B.Tech Computer Science & Engineering",
    sub: "Lovely Professional University",
    year: "2025 – Present",
    tag: "Current Academic Pursuit",
    role: "Undergraduate CSE Student",
    highlights: [
      "Studying Computer Science & Engineering as a dedicated B.Tech student with an academic GPA of 8.89/10.",
      "Building practical software projects (such as LPU Events) alongside rigorous academic coursework.",
      "Developing core programming (Python, C, JavaScript), web development, and database management capabilities.",
      "Learning through hands-on project implementation, active problem-solving, and continuous technology exploration.",
      "Targeting international academic exposure through semester exchange programs."
    ],
    tech: ["Python", "C", "JavaScript", "DBMS", "SQL", "HTML/CSS", "Git", "VS Code"],
    stats: "GPA: 8.89 / 10"
  },
  {
    id: "MILESTONE 02",
    category: "Extracurricular Leadership",
    title: "Lead Student Event Organizer",
    sub: "Event Management & Coordination",
    year: "2020 – 2024",
    tag: "4 Years Continuous Leadership",
    role: "Lead Student Organizer",
    highlights: [
      "Led and organized major institutional events continuously over four consecutive years (2020–2024).",
      "Planned, structured, and executed flagship events including farewells, freshers' welcomes, and Teachers' Day celebrations.",
      "Successfully coordinated large student bodies, faculty members, and external event vendors.",
      "Developed robust leadership, interpersonal communication, crisis management, and teamwork capabilities."
    ],
    tech: ["Leadership", "Teamwork", "Communication", "Event Planning", "Coordination", "Problem Solving"],
    stats: "4 Consecutive Years"
  },
  {
    id: "MILESTONE 03",
    category: "Higher Education",
    title: "Higher Secondary Education — Science",
    sub: "Nehru Balodyan Sr. Sec. School",
    year: "2022 – 2024",
    tag: "Higher Secondary",
    role: "Science Stream Student",
    highlights: [
      "Completed Higher Secondary Education focusing on Science and Mathematics curriculum.",
      "Built strong mathematical, analytical, and logical foundations for computer science.",
      "Actively engaged in science exhibitions and school-wide extracurricular activities."
    ],
    tech: ["Physics", "Chemistry", "Mathematics", "Analytical Thinking", "Science Curriculum"],
    stats: "Science Stream"
  },
  {
    id: "MILESTONE 04",
    category: "Secondary Education",
    title: "Secondary Education — Science",
    sub: "Nehru Balodyan Sr. Sec. School",
    year: "2020 – 2022",
    tag: "Secondary School",
    role: "Secondary Student",
    highlights: [
      "Completed Secondary Education with comprehensive science and general curriculum.",
      "Initiated first leadership responsibilities as Student Event Organizer in 2020.",
      "Developed early passion for technology, computers, and practical problem solving."
    ],
    tech: ["General Science", "Mathematics", "Computer Basics", "Foundational Logic"],
    stats: "Science & Academics"
  },
  {
    id: "MILESTONE 05",
    category: "Certifications",
    title: "Python Programming Certification",
    sub: "Infosys Springboard",
    year: "Verified",
    tag: "Technical Certification",
    role: "Certified Programmer",
    highlights: [
      "Earned official certification in Python Programming from Infosys Springboard.",
      "Demonstrated proficiency in Python syntax, data structures, functions, and algorithmic logic.",
      "Applied Python concepts towards building practical scripts and database-driven solutions."
    ],
    tech: ["Python", "Data Structures", "Algorithms", "Modular Scripting", "Infosys Springboard"],
    stats: "Infosys Certified"
  }
];

export default function HackathonsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const item = journeyMilestones[activeIndex];

  return (
    <section id="journey" aria-label="Learning, Leadership & Education Journey" className="relative py-16 sm:py-32 px-6 sm:px-8 md:px-16 lg:px-20 bg-black min-h-screen flex flex-col justify-center overflow-hidden">
      <FadingVideo src={import.meta.env.VITE_HACKATHONS_VIDEO_URL} className="z-0" style={{ filter: "grayscale(100%) brightness(0.24) contrast(1.25)" }} maxOpacity={0.38} fadeTop={22} fadeBottom={22} />
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="mb-8 sm:mb-16">
          <span className="text-sm font-body text-white/40 mb-3 sm:mb-4 block tracking-widest uppercase">// JOURNEY &amp; MILESTONES</span>
          <h2 className="font-heading italic text-white text-4xl sm:text-5xl md:text-6xl tracking-[-2px]">Learning &amp; Leadership</h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-white/50 max-w-2xl font-body font-light">
            Academic milestones, continuous development, event leadership, and certified technical learning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-stretch">
          {/* Sidebar selector */}
          <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-4 lg:max-h-[640px]">
            <span className="text-xs text-white/30 uppercase tracking-widest font-mono hidden lg:block">Select Milestone</span>
            <div className="flex lg:flex-col gap-2 sm:gap-3 overflow-x-auto lg:overflow-y-auto lg:overflow-x-hidden pb-3 lg:pb-0 pr-0 lg:pr-1 snap-x lg:snap-y scrollbar-hide">
              {journeyMilestones.map((m, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveIndex(index)}
                    className="text-left flex-shrink-0 lg:flex-shrink snap-start w-64 sm:w-72 lg:w-full relative px-4 sm:px-6 py-3 sm:py-4 rounded-[1.25rem] border transition-all duration-300 focus:outline-none cursor-pointer text-white"
                    style={{
                      borderColor: isActive ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.03)',
                      background: isActive ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.01)',
                    }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeMilestoneIndicator"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-l-full hidden lg:block"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <div className="flex justify-between items-start mb-1 sm:mb-1.5">
                      <span className="text-[9px] sm:text-[10px] tracking-widest font-mono text-white/40 uppercase">{m.category}</span>
                      <span className="text-[10px] sm:text-xs font-mono text-white/30 flex items-center gap-1">
                        <Calendar className="w-3 h-3 opacity-60" /> {m.year}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-heading italic text-white/95 line-clamp-1 mb-1">{m.title}</h3>
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <div className="flex items-center justify-center w-4 h-4 rounded-full bg-white/5 border border-white/10">
                        <Sparkles className="w-2.5 h-2.5 text-white/60" />
                      </div>
                      <span className="text-[10px] sm:text-xs text-white/60 font-body font-light truncate">{m.tag}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-7 flex flex-col">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass border border-white/5 rounded-2xl sm:rounded-3xl p-5 sm:p-8 h-full min-h-0 sm:min-h-[500px] lg:min-h-[580px] flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-white/5 pb-4 sm:pb-6 mb-4 sm:mb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                      <span className="text-[9px] sm:text-[10px] font-mono tracking-widest bg-white/[0.04] border border-white/5 px-2.5 py-0.5 sm:py-1 rounded-full text-white/50 uppercase">
                        {item.sub}
                      </span>
                      <span className="text-[9px] sm:text-[10px] font-mono tracking-widest bg-white/10 text-white/90 px-2.5 py-0.5 sm:py-1 rounded-full uppercase flex items-center gap-1 border border-white/10">
                        <Award className="w-3 h-3 text-green-400" /> {item.stats}
                      </span>
                    </div>
                    <h4 className="font-heading italic text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-none">
                      {item.title}
                    </h4>
                  </div>
                  <div className="flex-shrink-0 sm:text-right">
                    <span className="text-[10px] sm:text-xs text-white/30 font-mono">Period</span>
                    <span className="text-xs sm:text-sm font-heading italic text-white whitespace-nowrap block mt-0.5">
                      {item.year}
                    </span>
                  </div>
                </div>

                {/* Role badge */}
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 bg-white/[0.02] border border-white/5 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 w-fit">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] sm:text-xs font-mono text-white/50 uppercase tracking-widest">Position:</span>
                  <span className="text-[10px] sm:text-xs font-body font-medium text-white">{item.role}</span>
                </div>

                {/* Highlights */}
                <div className="space-y-2.5 sm:space-y-3 mb-6">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-white/70 font-body font-light leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/40 flex-shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills/Tags */}
              <div className="pt-4 border-t border-white/5">
                <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider block mb-2">Competencies &amp; Focus</span>
                <div className="flex flex-wrap gap-1.5">
                  {item.tech.map((t) => (
                    <span key={t} className="liquid-glass rounded-full px-2.5 py-0.5 text-[10px] sm:text-xs text-white/70 font-body">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
