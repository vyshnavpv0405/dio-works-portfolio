import { Compass, Layers, Target, UserCheck } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const pillars = [
  {
    icon: UserCheck,
    title: 'Honest Positioning',
    text: 'I am at the beginning of my career — no inflated titles, no fake metrics. Everything here reflects real study, structured practice, and steady improvement.',
  },
  {
    icon: Layers,
    title: 'Strategy + Visual Craft',
    text: 'Good marketing needs clear messaging and clean presentation. Learning design and video editing alongside strategy helps me turn ideas into tangible assets.',
  },
  {
    icon: Target,
    title: 'Direction: Performance Marketing',
    text: 'My long-term focus is measurable growth — building from strong fundamentals toward Meta Ads, Google Ads, analytics, and conversion tracking.',
  },
  {
    icon: Compass,
    title: 'Rooted in Kerala, Building Globally',
    text: 'Based in Kerala, India, studying how local mobile-first audiences and modern digital brands communicate across social and search.',
  },
];

export function AboutSection() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left narrative */}
          <div className="lg:col-span-5">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              01 / About Me
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Learning by building, one disciplined project at a time.
            </h2>
            <p className="mt-5 text-sm leading-7 text-zinc-300 sm:text-base">
              I’m Vyshnav P V, the creator behind <span className="font-medium text-white">Dio Works</span>.
              I’m currently developing foundational skills in digital marketing, graphic design, and
              short-form video editing with a clear career ambition: becoming a dependable Digital Marketing
              and Performance Marketing professional.
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base">
              Rather than waiting for a job title to start thinking like a marketer, I use concept projects
              and practice audits to sharpen research habits, content strategy, visual hierarchy, and
              storytelling. Every case study on this site is transparently labeled as practice or concept work.
            </p>

            {/* Compact learning timeline */}
            <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#111114] p-5">
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
                Learning Trajectory
              </p>
              <ol className="mt-4 space-y-3.5 text-sm">
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#FF5A1F]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-white">Now: </span>
                    <span className="text-zinc-400">
                      Digital marketing fundamentals, content strategy, Canva, InDesign basics &amp; Reels editing.
                    </span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-zinc-500" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-white">Next: </span>
                    <span className="text-zinc-400">
                      Verified certifications, hands-on internships, and real-world client briefs.
                    </span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full border border-[#FF5A1F]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-white">Goal: </span>
                    <span className="text-zinc-400">
                      Meta Ads, Google Ads, GA4, GTM, conversion tracking &amp; performance marketing.
                    </span>
                  </div>
                </li>
              </ol>
            </div>
          </div>

          {/* Right pillars grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-xl border border-white/[0.08] bg-[#111114] p-6 transition-colors hover:border-[#FF5A1F]/35"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#18181D] text-[#FF5A1F]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
