import { useState, FormEvent } from 'react';
import { ArrowUpRight, Loader2, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';
import FadingVideo from '../components/FadingVideo';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill out all fields before sending.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
      .then(async (response) => {
        const contentType = response.headers.get("content-type");
        let responseData;
        if (contentType && contentType.includes("application/json")) {
          responseData = await response.json();
        }
        if (!response.ok) {
          throw new Error(responseData?.error || response.statusText || 'Failed to send message.');
        }
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      })
      .catch((error) => {
        setStatus('error');
        setErrorMessage(error.message || 'Network error. Please try again later.');
      });
  };

  return (
    <section id="contact" aria-label="Contact Ansh Singh — Get In Touch" className="relative py-16 sm:py-32 px-6 sm:px-8 md:px-16 lg:px-20 bg-black min-h-[80vh] sm:min-h-screen overflow-hidden flex flex-col justify-center">
      <FadingVideo src={import.meta.env.VITE_CONTACT_VIDEO_URL} className="z-0" style={{ filter: "hue-rotate(90deg) saturate(1.2) brightness(0.5)", transform: "scale(1.1)" }} maxOpacity={0.3} fadeTop={22} fadeBottom={22} />
      <div className="relative z-10 container mx-auto max-w-5xl">
        <span className="text-sm font-body text-white/40 mb-3 sm:mb-4 block tracking-widest uppercase">// Contact</span>
        <h2 className="font-heading italic text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[-2px] mb-6 sm:mb-12">Start a conversation</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-16 lg:gap-24">
          <div>
            <p className="text-sm sm:text-base text-white/60 font-body font-light mb-6 sm:mb-10 leading-relaxed">
              I'm open to discussing software projects, technology explorations, academic collaborations, or semester exchange opportunities. Feel free to reach out!
            </p>
            <div className="flex flex-col gap-4 sm:gap-6">
              <a href="mailto:anshsingh01337@gmail.com" className="flex items-center gap-3 sm:gap-4 group w-fit">
                <div className="w-10 h-10 sm:w-12 sm:h-12 liquid-glass rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-white/70 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-white/40 font-mono block">Direct Email</span>
                  <span className="text-sm sm:text-base text-white/90 font-body group-hover:text-white transition-colors">anshsingh01337@gmail.com</span>
                </div>
              </a>

              <a href="tel:+918303222130" className="flex items-center gap-3 sm:gap-4 group w-fit">
                <div className="w-10 h-10 sm:w-12 sm:h-12 liquid-glass rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-white/70 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-white/40 font-mono block">Phone</span>
                  <span className="text-sm sm:text-base text-white/90 font-body group-hover:text-white transition-colors">+91 8303222130</span>
                </div>
              </a>

              <div className="flex items-center gap-3 sm:gap-4 group w-fit">
                <div className="w-10 h-10 sm:w-12 sm:h-12 liquid-glass rounded-full flex items-center justify-center">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white/70" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-white/40 font-mono block">Location</span>
                  <span className="text-sm sm:text-base text-white/90 font-body">Phagwara, Punjab, India</span>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-5">
            <input type="text" id="contact-name" aria-label="Your Name" placeholder="Your Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full liquid-glass rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-white/40 font-body focus:outline-none focus:bg-white/[0.03] transition-all bg-transparent border border-transparent focus:border-white/10" />
            <input type="email" id="contact-email" aria-label="Your Email Address" placeholder="Your Email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full liquid-glass rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-white/40 font-body focus:outline-none focus:bg-white/[0.03] transition-all bg-transparent border border-transparent focus:border-white/10" />
            <textarea id="contact-message" aria-label="Your Message" placeholder="Your Message..." rows={3} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full liquid-glass rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-white/40 font-body focus:outline-none focus:bg-white/[0.03] transition-all resize-none bg-transparent border border-transparent focus:border-white/10" />
            {status === 'error' && <div className="text-red-400 text-xs sm:text-sm font-body px-2">{errorMessage}</div>}
            {status === 'success' && <div className="text-green-400 text-xs sm:text-sm font-body px-2 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Message sent successfully!</div>}
            <button type="submit" disabled={status === 'loading'} className="liquid-glass-strong rounded-full px-6 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm font-medium text-white flex items-center justify-center gap-2 hover:bg-white/10 transition-colors mt-1 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
              {status === 'loading' ? (<>Sending... <Loader2 className="w-4 h-4 animate-spin" /></>) : (<>Send Message <ArrowUpRight className="w-4 h-4" /></>)}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
