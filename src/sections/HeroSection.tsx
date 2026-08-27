import { motion } from 'motion/react';
import { ArrowUpRight, GraduationCap, Calendar, Award, Code2 } from 'lucide-react';
import FadingVideo from '../components/FadingVideo';
import BlurText from '../components/BlurText';

const fadeInUp = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  animate: { filter: 'blur(0px)', opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: 'easeOut' }
};

export default function HeroSection() {
  return (
    <section id="portfolio" aria-label="Hero — Ansh Singh CSE Student & Developer" className="relative min-h-screen w-full overflow-hidden bg-black flex flex-col pt-24 pb-12 justify-between">
      <FadingVideo
        src={import.meta.env.VITE_HERO_VIDEO_URL}
        className="z-0"
        style={{ objectPosition: 'center top' }}
        maxOpacity={0.4}
        fadeBottom={22}
        preload="auto"
      />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.4 }}
          className="liquid-glass rounded-full flex items-center p-1 pr-4 mb-8"
        >
          <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full mr-3">Ansh Singh</span>
          <span className="text-xs sm:text-sm text-white/90 font-light">CSE Student &amp; Developer</span>
        </motion.div>

        {/* Main Heading */}
        <BlurText 
          text="Hi, I'm Ansh" 
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-heading italic text-white leading-[0.9] max-w-4xl text-center tracking-[-2px]"
        />

        {/* Hero Subtitle */}
        <motion.p
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.8 }}
          className="mt-6 sm:mt-8 text-sm sm:text-base md:text-lg text-white/80 max-w-2xl font-body font-light leading-relaxed text-center"
        >
          I'm a Computer Science &amp; Engineering student at Lovely Professional University who enjoys building practical software and learning through hands-on projects.
        </motion.p>
        <motion.p
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.95 }}
          className="mt-2 text-xs sm:text-sm text-white/50 max-w-xl font-body font-light leading-relaxed text-center"
        >
          Interested in web development, programming, databases, technology, innovation, and continuously improving software engineering skills.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-8 sm:mt-10"
        >
          <button onClick={() => { document.getElementById('archives')?.scrollIntoView({ behavior: 'smooth' }) }} className="liquid-glass-strong rounded-full px-7 py-3 text-sm font-medium text-white flex items-center gap-2 hover:scale-105 transition-transform active:scale-95 cursor-pointer">
            View Projects <ArrowUpRight className="w-4 h-4" />
          </button>
          <button onClick={() => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="flex items-center gap-2 text-sm font-medium hover:text-white/80 transition-opacity cursor-pointer text-white/90">
            Let's Connect <div className="w-6 h-6 flex items-center justify-center liquid-glass rounded-full"><ArrowUpRight className="w-3 h-3" /></div>
          </button>
        </motion.div>

        {/* Key Stats Bar */}
        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 1.25 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-16 w-full max-w-3xl"
        >
          <div className="liquid-glass rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center border border-white/5">
            <span className="text-xl sm:text-2xl font-heading italic text-white">8.89 <span className="text-xs text-white/40">/ 10</span></span>
            <span className="text-[10px] sm:text-xs text-white/50 font-body uppercase tracking-wider mt-0.5">Academic GPA</span>
          </div>
          <div className="liquid-glass rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center border border-white/5">
            <span className="text-xl sm:text-2xl font-heading italic text-white">2025</span>
            <span className="text-[10px] sm:text-xs text-white/50 font-body uppercase tracking-wider mt-0.5">LPU Events</span>
          </div>
          <div className="liquid-glass rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center border border-white/5">
            <span className="text-xl sm:text-2xl font-heading italic text-white">4 Years</span>
            <span className="text-[10px] sm:text-xs text-white/50 font-body uppercase tracking-wider mt-0.5">Event Leadership</span>
          </div>
          <div className="liquid-glass rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center border border-white/5">
            <span className="text-xl sm:text-2xl font-heading italic text-white">CSE</span>
            <span className="text-[10px] sm:text-xs text-white/50 font-body uppercase tracking-wider mt-0.5">B.Tech Major</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 1.4 }}
        className="relative z-10 flex flex-col items-center gap-3 pt-8 pb-4 opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
        onClick={() => { document.getElementById('expertise')?.scrollIntoView({ behavior: 'smooth' }) }}
      >
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/0 via-white/50 to-white/0 animate-pulse" />
        <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-body font-light text-white">SCROLL TO EXPLORE</span>
      </motion.div>
    </section>
  );
}
