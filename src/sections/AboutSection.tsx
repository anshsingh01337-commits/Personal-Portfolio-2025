import FadingVideo from '../components/FadingVideo';
import { MapPin, Mail, Phone, GraduationCap } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" aria-label="About Ansh Singh" className="relative py-16 sm:py-32 px-6 sm:px-8 md:px-16 lg:px-20 bg-black overflow-hidden w-full flex justify-center">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-white/[0.02] to-black" />
      <div className="relative z-10 w-full max-w-6xl">
        <div className="flex flex-col md:flex-row gap-10 sm:gap-16 lg:gap-20 items-center">
          {/* Video / Visual Container */}
          <div className="relative w-full md:w-5/12 aspect-[4/5] sm:aspect-[3/4] max-w-[280px] sm:max-w-md mx-auto md:mx-0 liquid-glass rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden group flex-shrink-0">
            <div className="absolute inset-2 md:inset-4 rounded-[2rem] overflow-hidden bg-black flex flex-col justify-end p-6">
              <FadingVideo
                src={import.meta.env.VITE_ABOUT_VIDEO_URL}
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 absolute inset-0"
                maxOpacity={0.9}
              />
              <div className="relative z-10 liquid-glass-strong rounded-2xl p-4 border border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-2 mb-1">
                  <GraduationCap className="w-4 h-4 text-white/80" />
                  <span className="text-xs font-semibold text-white">Lovely Professional University</span>
                </div>
                <p className="text-[11px] text-white/60 font-body">B.Tech Computer Science &amp; Engineering</p>
                <div className="mt-2 flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-[10px] text-white/40 font-mono">Academic GPA</span>
                  <span className="text-xs font-mono font-medium text-green-400">8.89 / 10</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Text Content */}
          <div className="flex-1">
            <span className="text-sm font-body text-white/40 mb-3 block tracking-widest uppercase">// Introduction</span>
            <h2 className="font-heading italic text-4xl sm:text-5xl md:text-6xl text-white mb-6 leading-tight tracking-[-1px]">
              Overview.
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-white/70 font-body font-light leading-relaxed mb-8">
              <p>
                I'm <strong className="text-white font-medium">Ansh Singh</strong>, a Computer Science &amp; Engineering student at <strong className="text-white font-medium">Lovely Professional University</strong> with a GPA of <strong className="text-white font-medium">8.89/10</strong>. I enjoy learning through practical projects and exploring how technology can be used to solve real-world problems.
              </p>
              <p>
                I developed an independent university event-listing platform (<strong className="text-white font-medium">LPU Events</strong>) and have experience with programming, web development, databases, and development tools. I'm particularly interested in technology and innovation while continuously developing my programming, problem-solving, communication, and software development skills.
              </p>
              <p className="text-white/50 text-xs sm:text-sm">
                I'm also interested in gaining international academic exposure through a semester exchange program.
              </p>
            </div>

            {/* Quick Contact Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="flex items-center gap-3 liquid-glass rounded-xl p-3 border border-white/5">
                <MapPin className="w-4 h-4 text-white/60 flex-shrink-0" />
                <span className="text-xs text-white/80 font-body">Phagwara, Punjab, India</span>
              </div>
              <a href="mailto:anshsingh01337@gmail.com" className="flex items-center gap-3 liquid-glass rounded-xl p-3 border border-white/5 hover:bg-white/[0.04] transition-colors">
                <Mail className="w-4 h-4 text-white/60 flex-shrink-0" />
                <span className="text-xs text-white/80 font-body truncate">anshsingh01337@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 liquid-glass rounded-xl p-3 border border-white/5">
                <Phone className="w-4 h-4 text-white/60 flex-shrink-0" />
                <span className="text-xs text-white/80 font-body">+91 8303222130</span>
              </div>
              <div className="flex items-center gap-3 liquid-glass rounded-xl p-3 border border-white/5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-green-400/90 font-body">Open to Collaborations</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-white/5">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-white/40 hover:text-white transition-colors font-body">
                GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-white/40 hover:text-white transition-colors font-body">
                LinkedIn
              </a>
              <a href="mailto:anshsingh01337@gmail.com" className="text-xs sm:text-sm text-white/40 hover:text-white transition-colors font-body">
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
