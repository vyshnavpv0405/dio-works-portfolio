import { ArrowRight, Download, MapPin, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function HeroSection() {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.07] pt-30 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Background texture and ambience */}
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-[#111114]/90 px-3.5 py-1.5 text-xs text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-mono)] tracking-tight">
                Digital Marketing &amp; Creative
              </span>
              <span className="text-zinc-600" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                {siteConfig.location}
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.15rem] lg:leading-[1.04]">
              I’m Vyshnav P V.{' '}
              <span className="text-[#FF5A1F]">Marketing meets creative.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              I’m building <strong className="font-semibold text-white">{siteConfig.brandName}</strong> as a marketing-focused creative portfolio.
              My background in customer-facing retail sales and ongoing diploma training shapes how I approach content, visual design, and digital strategy.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-[#FF5A1F] px-5 py-3 text-sm font-semibold text-[#09090B] transition-all hover:bg-[#FF713E]"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#111114] px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-white/30 hover:bg-[#19191E]"
              >
                View GitHub Profile
              </a>
              <a
                href={`${baseUrl}${siteConfig.resumePath}`}
                download="Vyshnav-PV-Dio-Works-CV.pdf"
                className="inline-flex items-center gap-2 rounded-md px-3.5 py-3 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                <Download className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
                Download CV
              </a>
            </div>

            {/* Honest focus strip */}
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-5 border-t border-white/[0.08] pt-7">
              <div>
                <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
                  Training
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-white">Diploma in Progress</dd>
              </div>
              <div>
                <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
                  Background
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-white">Electronics Retail Sales</dd>
              </div>
              <div>
                <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
                  Goal
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-white">Performance Marketing</dd>
              </div>
            </dl>
          </div>

          {/* Right featured showcase frame */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111114] p-3 shadow-2xl shadow-black/60">
              <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-zinc-950">
                <img
                  src={`${baseUrl}images/brand-identity.jpg`}
                  fetchPriority="high"
                  alt="Dio Works brand identity flat-lay featuring obsidian stationery, white grid card, and signal orange swatch"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#09090B]/85 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
                  <Sparkles className="h-3 w-3 text-[#FF5A1F]" aria-hidden="true" />
                  Personal Brand Concept
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 px-2 pt-4 pb-1">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                    Dio Works Identity System
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Strategy · Graphic Design · Short-Form Video
                  </p>
                </div>
                <a
                  href="#design"
                  className="shrink-0 rounded-md border border-white/10 px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] text-zinc-300 transition-colors hover:border-[#FF5A1F]/60 hover:text-white"
                >
                  View →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
