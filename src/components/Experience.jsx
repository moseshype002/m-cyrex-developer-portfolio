import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

function TimelineItem({ icon: Icon, title, subtitle, period, description, tags }) {
  return (
    <div className="relative pl-8 pb-8 last:pb-0">
      {/* Timeline line */}
      <div className="absolute left-[11px] top-6 bottom-0 w-px bg-white/10 last:hidden" />
      {/* Dot */}
      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-navy-800 border-2 border-electric/50 flex items-center justify-center">
        <Icon className="w-3 h-3 text-electric-light" />
      </div>
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          {period && (
            <span className="text-sm text-slate-500">{period}</span>
          )}
        </div>
        {subtitle && (
          <p className="text-electric-light text-sm font-medium mb-2">
            {subtitle}
          </p>
        )}
        {description && (
          <p className="text-slate-400 text-sm leading-relaxed mb-3">
            {description}
          </p>
        )}
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 text-xs rounded bg-white/5 text-slate-400"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const { experience, education, certifications } = portfolio;
  const hasExperience = experience?.length > 0;
  const hasEducation = education?.length > 0;
  const hasCerts = certifications?.length > 0;

  if (!hasExperience && !hasEducation && !hasCerts) {
    return (
      <section id="experience" className="section-padding bg-navy-900/40">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Background"
            title="Experience & Education"
            description="Professional experience, education and certifications will appear here once added to the configuration file."
          />
          <p className="text-center text-slate-500 text-sm max-w-md mx-auto">
            Open <code className="text-electric-light">src/data/portfolio.js</code> and
            fill in the <code className="text-electric-light">experience</code>,{' '}
            <code className="text-electric-light">education</code> and{' '}
            <code className="text-electric-light">certifications</code> arrays.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="experience" className="section-padding bg-navy-900/40">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Background"
          title="Experience & Education"
          description="A summary of my professional journey, education and continuous learning."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Experience */}
          {hasExperience && (
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-electric-light mb-6">
                <Briefcase className="w-4 h-4" />
                Work Experience
              </h3>
              <div>
                {experience.map((item, i) => (
                  <TimelineItem
                    key={i}
                    icon={Briefcase}
                    title={item.role}
                    subtitle={item.company}
                    period={item.period}
                    description={item.description}
                    tags={item.technologies}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Education + Certs */}
          <div className="space-y-10">
            {hasEducation && (
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-electric-light mb-6">
                  <GraduationCap className="w-4 h-4" />
                  Education
                </h3>
                <div>
                  {education.map((item, i) => (
                    <TimelineItem
                      key={i}
                      icon={GraduationCap}
                      title={item.degree}
                      subtitle={item.institution}
                      period={item.period}
                      description={item.description}
                    />
                  ))}
                </div>
              </div>
            )}

            {hasCerts && (
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-electric-light mb-6">
                  <Award className="w-4 h-4" />
                  Certifications
                </h3>
                <div className="space-y-4">
                  {certifications.map((cert, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/5"
                    >
                      <Award className="w-5 h-5 text-electric-light flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-white">{cert.name}</p>
                        <p className="text-sm text-slate-400">
                          {cert.issuer}
                          {cert.year && ` · ${cert.year}`}
                        </p>
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-electric-light hover:underline mt-1 inline-block"
                          >
                            View credential
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
