import { FolderGit2, Link } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import Button from './ui/Button';

export default function Hero() {
  const { name, title, tagline, shortIntro, availability, linkedin, github } =
    portfolio;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-16 section-padding overflow-hidden"
    >
      {/* Subtle background gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-electric/10 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 rounded-full bg-cyan/5 blur-3xl" />
      </div>

      <div className="container-narrow relative grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
        {/* Text content */}
        <div className="order-2 lg:order-1">
          {/* Availability badge */}
          {availability?.status === 'available' && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {availability.text}
            </div>
          )}

          <p className="text-electric-light font-medium text-sm tracking-wide uppercase mb-3">
            {title}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.15] tracking-tight mb-5">
            {tagline}
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed max-w-xl mb-8">
            {shortIntro}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-8">
            <Button href="#projects" variant="primary" size="lg" icon="arrow">
              View Projects
            </Button>
            <Button
              href="/cv.pdf"
              download="CV.pdf"
              variant="secondary"
              size="lg"
              icon="download"
            >
              Download CV
            </Button>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-electric/40 hover:bg-electric/10 transition-all"
                aria-label="LinkedIn"
              >
                <Link className="w-5 h-5" />
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-electric/40 hover:bg-electric/10 transition-all"
                aria-label="GitHub"
              >
                <FolderGit2 className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        {/* Profile image */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative">
            {/* Decorative ring */}
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-electric/40 via-cyan/20 to-transparent blur-sm opacity-60" />
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-white/10 bg-navy-800 shadow-2xl shadow-electric/10">
              <img
                src="/images/profile.jpg"
                alt={name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/profile-placeholder.svg';
                }}
              />
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-2 -right-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-cyan-light">
              Full-Stack
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
