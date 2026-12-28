import {
  Code2,
  Palette,
  Braces,
  Atom,
  Smartphone,
  Server,
  Network,
  Webhook,
  Database,
  GitBranch,
  FolderGit2,
  Code,
  Sparkles,
  PenTool,
  Clapperboard,
  Layers,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

const iconMap = {
  Code2,
  Palette,
  Braces,
  Atom,
  Smartphone,
  Server,
  Network,
  Webhook,
  Database,
  GitBranch,
  FolderGit2,
  Code,
  Sparkles,
  PenTool,
  Clapperboard,
  Layers,
};

function SkillGroup({ title, items }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-electric-light mb-4">
        {title}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map((skill) => {
          const Icon = iconMap[skill.icon] || Code2;
          return (
            <div
              key={skill.name}
              className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/5 hover:border-electric/30 hover:bg-electric/5 transition-all duration-200"
            >
              <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-navy-800 flex items-center justify-center text-electric-light group-hover:text-cyan transition-colors">
                <Icon className="w-4.5 h-4.5" strokeWidth={1.75} />
              </div>
              <span className="text-sm font-medium text-slate-200">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  const { skills } = portfolio;

  return (
    <section id="skills" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Expertise"
          title="Technical Skills"
          description="Technologies and tools I work with to build modern digital solutions."
        />

        <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
          <SkillGroup title="Frontend" items={skills.frontend} />
          <SkillGroup title="Backend" items={skills.backend} />
          <SkillGroup title="Database" items={skills.database} />
          <SkillGroup title="Tools" items={skills.tools} />
          {skills.additional?.length > 0 && (
            <div className="md:col-span-2">
              <SkillGroup title="Additional" items={skills.additional} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
