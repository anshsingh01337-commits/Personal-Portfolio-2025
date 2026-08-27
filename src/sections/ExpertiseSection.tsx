import { motion } from 'motion/react';
import { Globe, Code2, Database, Compass } from 'lucide-react';
import FadingVideo from '../components/FadingVideo';

const expertiseCards = [
  {
    icon: Globe,
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    title: 'Web Developer',
    desc: 'Building clean, responsive web applications and interactive interfaces focused on performance and seamless usability.',
  },
  {
    icon: Code2,
    tags: ['Python', 'C', 'Algorithms', 'Software Design'],
    title: 'Software Developer',
    desc: 'Writing structured, modular code and implementing core logic with strong fundamental computer science principles.',
  },
  {
    icon: Database,
    tags: ['DBMS', 'SQL', 'Data Modeling', 'Problem Solving'],
    title: 'Problem Solver',
    desc: 'Applying relational database concepts, algorithmic thinking, and analytical techniques to solve practical challenges.',
  },
  {
    icon: Compass,
    tags: ['Innovation', 'GitHub', 'Learning', 'VS Code'],
    title: 'Technology Explorer',
    desc: 'Continuously exploring emerging tools, modern software paradigms, and hands-on implementations through self-driven projects.',
  },
];

export default function ExpertiseSection() {
  return (
    <section id="expertise" aria-label="Role & Core Competencies" className="relative min-h-screen w-full bg-black flex flex-col justify-center overflow-hidden py-16 sm:py-24">
      <FadingVideo
        src={import.meta.env.VITE_EXPERTISE_VIDEO_URL}
        className="z-0"
        style={{ filter: "brightness(0.7) contrast(1.05)", objectPosition: "center center" }}
        maxOpacity={0.32}
        fadeTop={22}
        fadeBottom={22}
      />

      <div className="relative z-10 px-6 sm:px-8 md:px-16 lg:px-20 py-8 flex flex-col justify-center container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-12"
        >
          <span className="text-sm font-body text-white/40 mb-3 sm:mb-4 block tracking-widest uppercase">// CAPABILITIES &amp; FOCUS</span>
          <h2 className="font-heading italic text-white text-4xl sm:text-6xl md:text-7xl lg:text-[6.5rem] leading-[0.9] tracking-[-3px]">
            Core Focus <br />&amp; Exploration
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/60 font-body font-light max-w-xl">
            Practical development positioning driven by hands-on project creation, structured learning, and strong foundational engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-4">
          {expertiseCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-40px" }}
                className="liquid-glass rounded-[1.25rem] p-5 sm:p-6 min-h-[280px] sm:min-h-[340px] flex flex-col justify-between group hover:bg-white/[0.03] transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-10 h-10 liquid-glass rounded-xl flex items-center justify-center text-white flex-shrink-0">
                      <Icon className="w-5 h-5 text-white/90" />
                    </div>
                  </div>
                  <h3 className="font-heading italic text-2xl sm:text-3xl text-white tracking-[-0.5px] leading-tight mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 font-body font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 mt-auto border-t border-white/5">
                  {card.tags.map(tag => (
                    <span key={tag} className="liquid-glass rounded-full px-2.5 py-0.5 text-[10px] text-white/70 font-body">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
