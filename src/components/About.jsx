import { portfolio } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

export default function About() {
  const { about, name } = portfolio;

  return (
    <section id="about" className="section-padding bg-navy-900/50">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="About"
          title="About Me"
          description="A brief introduction to who I am and what drives my work."
        />

        <div className="max-w-3xl mx-auto space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
          {about.paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
