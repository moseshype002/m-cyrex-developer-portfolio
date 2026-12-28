import { ExternalLink, FolderGit2 } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';
import Button from './ui/Button';

const statusStyles = {
  Live: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  'In Development': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Completed: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  Concept: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
};

function ProjectCard({ project }) {
  return (
    <article className="group flex flex-col rounded-2xl bg-navy-900/60 border border-white/5 overflow-hidden hover:border-electric/25 transition-all duration-300">
      {/* Image / placeholder */}
      <div className="relative aspect-[16/10] bg-navy-800 overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.nextElementSibling?.classList.remove('hidden');
          }}
        />
        <div className="hidden absolute inset-0 flex items-center justify-center bg-navy-800">
          <FolderGit2 className="w-12 h-12 text-slate-600" />
        </div>
        <div className="absolute top-3 right-3">
          <span
            className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full border ${
              statusStyles[project.status] || statusStyles['In Development']
            }`}
          >
            {project.status}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-electric-light transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-slate-300 border border-white/5"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-2 border-t border-white/5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-electric-light hover:text-cyan transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          ) : (
            <span className="text-sm text-slate-500">Demo coming soon</span>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors ml-auto"
            >
              <FolderGit2 className="w-4 h-4" />
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { projects } = portfolio;

  return (
    <section id="projects" className="section-padding bg-navy-900/40">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Work"
          title="Featured Projects"
          description="A selection of projects that demonstrate my approach to building practical digital solutions."
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {projects.length === 0 && (
          <p className="text-center text-slate-500">
            Projects will appear here once added in the configuration file.
          </p>
        )}
      </div>
    </section>
  );
}
