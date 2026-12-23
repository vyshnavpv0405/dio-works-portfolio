import { useState, type ComponentType, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from './SocialIcons';

const socialIcons: Record<string, ComponentType<{ className?: string }>> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  whatsapp: MessageCircle,
};

export function ContactSection() {
  const { ref, visible } = useReveal();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Internship / Entry-Level Role');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [copied, setCopied] = useState(false);

  const buildPlainDraft = () =>
    `Hi Vyshnav,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${subject}\n\n${message.trim()}\n\n— Sent via Dio Works portfolio`;

  const validate = () => {
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return false;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!message.trim() || message.trim().length < 10) {
      setError('Please write a brief message (at least 10 characters).');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusNote('');
    if (!validate()) return;

    // Optional real endpoint (e.g., Formspree) configured in src/data/siteConfig.ts
    if (siteConfig.contact.formEndpoint) {
      try {
        const res = await fetch(siteConfig.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatusNote('Message submitted successfully. Thank you for reaching out!');
        setName('');
        setEmail('');
        setMessage('');
        return;
      } catch {
        setError('Could not submit automatically right now. Please copy the draft or use email.');
        return;
      }
    }

    // Honest static-site fallback: prepare email draft or copyable message
    const mailBody = encodeURIComponent(buildPlainDraft());
    const mailSubject = encodeURIComponent(`[Dio Works] ${subject} — ${name.trim()}`);
    if (!siteConfig.contact.isEmailPlaceholder) {
      window.location.href = `mailto:${siteConfig.contact.email}?subject=${mailSubject}&body=${mailBody}`;
      setStatusNote('Opening your email app with this message pre-filled.');
    } else {
      setStatusNote(
        'Message validated! Because this site runs on GitHub Pages with a placeholder email in siteConfig.ts, use "Copy Draft" below or connect your email/Formspree endpoint.'
      );
    }
  };

  const handleCopyDraft = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildPlainDraft());
      setCopied(true);
      setStatusNote('Message draft copied to clipboard.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Clipboard unavailable in this browser. Please select and copy manually.');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left info + socials */}
          <div className="lg:col-span-5">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              09 / Contact
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Let’s connect, learn, or collaborate.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Open to internships, entry-level digital marketing opportunities, feedback on practice
              work, and thoughtful collaborations in Kerala or remotely.
            </p>

            {/* Email line */}
            <div className="mt-7 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#111114] p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#18181D] text-[#FF5A1F]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-500">
                  Direct Email
                </p>
                <p className="truncate text-sm font-medium text-white">
                  {siteConfig.contact.email}
                </p>
                {siteConfig.contact.isEmailPlaceholder && (
                  <p className="text-[11px] text-zinc-500">Editable placeholder in siteConfig.ts</p>
                )}
              </div>
            </div>

            {/* Social Media Integration */}
            <div className="mt-8">
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
                Social Profiles
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {siteConfig.socials.map((social) => {
                  const Icon = socialIcons[social.id] ?? GitHubIcon;
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3 transition-colors hover:border-[#FF5A1F]/45"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon
                          className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-[#FF5A1F]"
                          aria-hidden="true"
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-white">
                            {social.label}
                          </span>
                          <span className="block truncate text-xs text-zinc-400">
                            {social.handle}
                          </span>
                        </span>
                      </span>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-wider ${
                          social.isPlaceholder
                            ? 'border-zinc-700 text-zinc-500'
                            : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                        }`}
                      >
                        {social.isPlaceholder ? 'Placeholder' : 'Live'}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8"
            >
              <h3 className="text-xl font-bold text-white">Send a message</h3>
              <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                Fields validate instantly. Static GitHub Pages hosting prepares a clean draft you
                can copy or send via email.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF5A1F] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF5A1F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-300">
                  Inquiry Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
                >
                  <option>Internship / Entry-Level Role</option>
                  <option>Practice Project Collaboration</option>
                  <option>Graphic Design / Creative Help</option>
                  <option>Feedback &amp; Mentorship</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick note about the opportunity, project idea, or feedback..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-white/10 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF5A1F] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                  {error}
                </p>
              )}

              {statusNote && (
                <p role="status" className="mt-4 rounded-lg border border-[#FF5A1F]/35 bg-[#FF5A1F]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#FFA37E]">
                  {statusNote}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[#FF5A1F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF713E]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.contact.formEndpoint ? 'Send Message' : 'Prepare Message'}
                </button>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#18181D] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                      Copy Draft
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
