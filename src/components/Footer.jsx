import { FolderGit2, Link, Download } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();
  const { name, linkedin, github } = portfolio;

  return (
    <footer className="border-t border-white/5 bg-navy-950">
      <div className="container-narrow px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="text-white font-semibold">
              {name.split(' ')[0]}
              <span className="text-electric">.</span>
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Full-Stack Software Developer
            </p>
          </div>

          <div className="flex items-center gap-4">
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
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
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <FolderGit2 className="w-5 h-5" />
              </a>
            )}
            <a
              href="/cv.pdf"
              download="CV.pdf"
              className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-electric-light transition-colors"
            >
              <Download className="w-4 h-4" />
              CV
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-sm text-slate-500">
          <p>
            © {year} {name}. Built with React, Vite & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
