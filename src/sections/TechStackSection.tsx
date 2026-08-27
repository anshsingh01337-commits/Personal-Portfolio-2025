import { motion } from 'motion/react';
import { 
  Code2, 
  Terminal, 
  Cpu, 
  Layout, 
  Database, 
  Globe, 
  Github, 
  FolderGit2, 
  FileCode, 
  Users, 
  MessageSquare, 
  Lightbulb, 
  Sparkles, 
  Award,
  Languages
} from 'lucide-react';
import FadingVideo from '../components/FadingVideo';

export default function TechStackSection() {
  return (
    <section id="stack" aria-label="Technical Skills & Technologies" className="relative py-16 sm:py-32 px-6 sm:px-8 md:px-16 lg:px-20 bg-black min-h-screen flex flex-col justify-center overflow-hidden">
      <FadingVideo
        src={import.meta.env.VITE_STACK_VIDEO_URL}
        className="z-0"
        maxOpacity={0.36}
        fadeTop={22}
        fadeBottom={22}
      />
      <div className="relative z-10 container mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-16 gap-4">
          <div>
            <span className="text-sm font-body text-white/40 mb-3 sm:mb-4 block tracking-widest uppercase">// SKILLS &amp; TECHNOLOGIES</span>
            <h2 className="font-heading italic text-white text-4xl sm:text-5xl md:text-6xl tracking-[-2px]">Technical Arsenal</h2>
          </div>
          <div className="liquid-glass rounded-xl px-4 py-2 flex items-center gap-2 border border-white/10 w-fit">
            <Award className="w-4 h-4 text-green-400" />
            <span className="text-xs text-white/80 font-body">Certified in Python (Infosys Springboard)</span>
          </div>
        </div>

        <div className="flex flex-col gap-8 sm:gap-14">
          {[
            {
              category: "Programming",
              skills: [
                { name: 'Python', desc: 'Core programming, algorithms & scripting', icon: Terminal },
                { name: 'C', desc: 'System fundamentals & structured memory logic', icon: Cpu },
                { name: 'JavaScript', desc: 'Client-side dynamic logic & DOM APIs', icon: Code2 },
              ]
            },
            {
              category: "Web Development",
              skills: [
                { name: 'HTML', desc: 'Semantic document structure & web accessibility', icon: Layout },
                { name: 'CSS', desc: 'Modern styling, layouts & animations', icon: Globe },
                { name: 'Responsive Design', desc: 'Adaptive UI across all screen sizes', icon: Sparkles },
              ]
            },
            {
              category: "Database",
              skills: [
                { name: 'DBMS', desc: 'Relational database management & data modeling', icon: Database },
                { name: 'SQL Fundamentals', desc: 'Relational data querying, joins & schema design', icon: FileCode },
              ]
            },
            {
              category: "Tools & Environment",
              skills: [
                { name: 'GitHub', desc: 'Collaborative code hosting & version control', icon: Github },
                { name: 'VS Code', desc: 'Primary IDE & debugging workflow', icon: FolderGit2 },
              ]
            },
            {
              category: "Soft Skills & Languages",
              skills: [
                { name: 'Leadership', desc: 'Lead Student Event Organizer (4 Years)', icon: Award },
                { name: 'Teamwork', desc: 'Collaborative project execution & coordination', icon: Users },
                { name: 'Communication', desc: 'Clear interpersonal & technical articulation', icon: MessageSquare },
                { name: 'Problem Solving', desc: 'Analytical approach to software challenges', icon: Lightbulb },
                { name: 'English (Fluent)', desc: 'Professional fluency in written & verbal communication', icon: Languages },
                { name: 'Hindi (Fluent)', desc: 'Native proficiency in written & verbal communication', icon: Languages },
              ]
            }
          ].map((section) => (
            <div key={section.category}>
              <h3 className="text-base sm:text-lg text-white/70 font-body mb-3 sm:mb-4 border-b border-white/10 pb-2 flex items-center justify-between">
                <span>{section.category}</span>
                <span className="text-[10px] text-white/30 uppercase tracking-widest font-mono">{section.skills.length} Items</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-2.5 sm:gap-4">
                {section.skills.map((skill, i) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.04 }}
                      viewport={{ once: true }}
                      className="group relative liquid-glass rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-white/5 overflow-hidden flex flex-col justify-between min-h-[90px] sm:min-h-[110px]"
                    >
                      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.02] transition-colors duration-300" />

                      <div className="relative z-10 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg liquid-glass flex items-center justify-center text-white/40 group-hover:text-white transition-colors flex-shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-heading italic text-white/95 leading-tight">{skill.name}</h4>
                          <p className="text-[11px] sm:text-xs text-white/45 font-body leading-snug font-light mt-0.5">{skill.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
