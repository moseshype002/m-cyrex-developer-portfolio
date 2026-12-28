import {
  Layers,
  Layout,
  Server,
  Webhook,
  BarChart3,
  Database,
  PenTool,
  Clapperboard,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

const iconMap = {
  Layers,
  Layout,
  Server,
  Webhook,
  BarChart3,
  Database,
  PenTool,
  Clapperboard,
};

export default function Services() {
  const { services } = portfolio;

  return (
    <section id="services" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="What I Offer"
          title="Services"
          description="Practical development and creative services focused on delivering real business value."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Layers;
            return (
              <div
                key={service.title}
                className="group p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-electric/30 hover:bg-electric/[0.04] transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-navy-800 flex items-center justify-center text-electric-light mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
