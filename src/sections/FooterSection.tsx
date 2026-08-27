import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function FooterSection() {
  const [copied, setCopied] = useState(false);
  const EMAIL = 'anshsingh01337@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const navLinks = [
    { name: 'Portfolio', target: 'portfolio' },
    { name: 'Expertise', target: 'expertise' },
    { name: 'About', target: 'about' },
    { name: 'Tech Stack', target: 'stack' },
    { name: 'Projects', target: 'archives' },
    { name: 'Journey', target: 'journey' },
    { name: 'Contact', target: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const socials = [
    { name: 'GitHub', href: 'https://github.com' },
    { name: 'LinkedIn', href: 'https://linkedin.com' },
    { name: 'Email', href: 'mailto:anshsingh01337@gmail.com' },
  ];

  return (
    <footer className="relative bg-black border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 100%, rgba(255,255,255,0.025) 0%, transparent 70%)' }} />
      <div className="relative z-10 px-6 sm:px-8 md:px-16 lg:px-20 pt-10 sm:pt-16 pb-6 sm:pb-10 container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-8">
          {/* Brand block */}
          <div className="col-span-2 md:col-span-4 flex flex-col gap-4 sm:gap-6">
            <div className="flex items-center gap-4">
              <div onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="w-10 h-10 sm:w-12 sm:h-12 liquid-glass flex items-center justify-center cursor-pointer group">
                <span className="font-heading italic text-xl sm:text-2xl lowercase transform -translate-y-0.5 group-hover:scale-110 transition-transform">as</span>
              </div>
              <div className="flex items-center gap-2 liquid-glass rounded-full px-3 py-1.5 sm:px-4 sm:py-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="text-[10px] sm:text-xs font-body text-green-400 font-medium">Open to Opportunities</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-white/40 font-body font-light leading-relaxed max-w-[30ch]">
              Ansh Singh — Computer Science &amp; Engineering Student at Lovely Professional University.
            </p>
          </div>

          {/* Navigation */}
          <div className="col-span-1 md:col-span-3 md:col-start-6 flex flex-col gap-3 sm:gap-4">
            <span className="text-[10px] text-white/25 uppercase tracking-widest font-body">Navigation</span>
            <nav className="flex flex-col gap-1.5 sm:gap-2.5">
              {navLinks.map(link => (
                <button key={link.name} onClick={() => scrollToSection(link.target)} className="text-xs sm:text-sm text-white/45 hover:text-white transition-colors font-body font-light text-left cursor-pointer">{link.name}</button>
              ))}
            </nav>
          </div>

          {/* Connect + Email */}
          <div className="col-span-1 md:col-span-3 md:col-start-10 flex flex-col gap-4 sm:gap-8">
            <div className="flex flex-col gap-3 sm:gap-4">
              <span className="text-[10px] text-white/25 uppercase tracking-widest font-body">Connect</span>
              <nav className="flex flex-col gap-1.5 sm:gap-2.5">
                {socials.map(s => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-white/45 hover:text-white transition-colors font-body font-light flex items-center gap-1.5 group">
                    {s.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-0.5 translate-x-0 group-hover:translate-x-0.5 transition-all" />
                  </a>
                ))}
              </nav>
            </div>

            {/* Email copy */}
            <button onClick={handleCopy} className="liquid-glass rounded-xl sm:rounded-2xl p-3 sm:p-4 flex flex-col gap-1.5 sm:gap-2 text-left group cursor-pointer hover:bg-white/[0.04] active:scale-[0.98] transition-all duration-200 w-full col-span-2 md:col-span-1">
              <span className="text-[10px] text-white/25 uppercase tracking-widest font-body">Get in touch</span>
              <span className="font-body text-xs sm:text-sm text-white/80 group-hover:text-white transition-colors break-all leading-snug">{EMAIL}</span>
              <span className={`text-[10px] font-body transition-all duration-300 flex items-center gap-1.5 ${copied ? 'text-green-400' : 'text-white/30 group-hover:text-white/50'}`}>
                {copied ? (<><CheckCircle2 className="w-3 h-3" /> Copied!</>) : (<><ArrowUpRight className="w-3 h-3" /> Click to copy</>)}
              </span>
            </button>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="mt-6 sm:mt-12 pt-4 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4">
          <p className="text-[10px] sm:text-xs text-white/20 font-body tracking-widest uppercase">© 2026 Ansh Singh. All rights reserved.</p>
          <p className="text-[10px] sm:text-xs text-white/15 font-body">B.Tech Computer Science &amp; Engineering · LPU</p>
        </div>
      </div>
    </footer>
  );
}
