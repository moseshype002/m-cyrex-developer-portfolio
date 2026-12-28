import { useState } from 'react';
import {
  Mail,
  Phone,
  MessageCircle,
  Link,
  FolderGit2,
  Send,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

export default function Contact() {
  const { email, phone, whatsapp, linkedin, github } = portfolio;

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormState((s) => ({
      ...s,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to send your message.');
      }

      setStatus({
        type: 'success',
        message: 'Your message has been sent successfully! Thank you for reaching out.',
      });

      setFormState({
        name: '',
        email: '',
        message: '',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error.message ||
          'Something went wrong. Please try again later.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Contact"
          description="I'm open to discussing projects, opportunities and collaborations."
        />

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <p className="text-slate-400 leading-relaxed">
              Prefer a direct channel? Reach out via email, WhatsApp or connect
              on LinkedIn and GitHub.
            </p>

            <div className="space-y-4">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-electric-light group-hover:bg-electric/10 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Email</p>
                    <p className="text-sm text-slate-200 group-hover:text-white">
                      {email}
                    </p>
                  </div>
                </a>
              )}

              {phone && (
                <a
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-electric-light group-hover:bg-electric/10 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Phone</p>
                    <p className="text-sm text-slate-200 group-hover:text-white">
                      {phone}
                    </p>
                  </div>
                </a>
              )}

              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-electric-light group-hover:bg-electric/10 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">WhatsApp</p>
                    <p className="text-sm text-slate-200 group-hover:text-white">
                      Chat on WhatsApp
                    </p>
                  </div>
                </a>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-electric/40 transition-all"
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
                  className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-electric/40 transition-all"
                  aria-label="GitHub"
                >
                  <FolderGit2 className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-navy-900/60 border border-white/5 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-300 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-navy-950 border border-white/10 text-white placeholder:text-slate-500 focus:border-electric/50 focus:ring-1 focus:ring-electric/30 outline-none transition"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-300 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-navy-950 border border-white/10 text-white placeholder:text-slate-500 focus:border-electric/50 focus:ring-1 focus:ring-electric/30 outline-none transition"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  maxLength={5000}
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-navy-950 border border-white/10 text-white placeholder:text-slate-500 focus:border-electric/50 focus:ring-1 focus:ring-electric/30 outline-none transition resize-y min-h-[120px]"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-4 rounded-lg border text-sm ${
                    status.type === 'success'
                      ? 'bg-green-500/10 border-green-500/20 text-green-200'
                      : 'bg-red-500/10 border-red-500/20 text-red-200'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-lg bg-electric hover:bg-electric-light text-white font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}