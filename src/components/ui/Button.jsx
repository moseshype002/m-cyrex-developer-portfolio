import { Download, ExternalLink, ArrowRight } from 'lucide-react';

const variants = {
  primary:
    'bg-electric hover:bg-electric-light text-white shadow-lg shadow-electric/20',
  secondary:
    'bg-white/5 hover:bg-white/10 text-white border border-white/10',
  outline:
    'border border-electric/50 text-electric-light hover:bg-electric/10',
  ghost: 'text-slate-300 hover:text-white hover:bg-white/5',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  onClick,
  icon,
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric disabled:opacity-50 disabled:pointer-events-none';

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        download={download}
        className={classes}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {icon === 'download' && <Download className="w-4 h-4" />}
        {icon === 'external' && <ExternalLink className="w-4 h-4" />}
        {icon === 'arrow' && <ArrowRight className="w-4 h-4" />}
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} {...props}>
      {icon === 'download' && <Download className="w-4 h-4" />}
      {icon === 'external' && <ExternalLink className="w-4 h-4" />}
      {icon === 'arrow' && <ArrowRight className="w-4 h-4" />}
      {children}
    </button>
  );
}
