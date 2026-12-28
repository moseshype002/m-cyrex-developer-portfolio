export default function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}>
      {eyebrow && (
        <p className="text-sm font-medium tracking-wider uppercase text-electric-light mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
