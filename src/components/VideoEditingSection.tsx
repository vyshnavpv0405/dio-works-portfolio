import { ArrowUpRight, Film, Play } from 'lucide-react';
import { projects, type ProjectItem } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

interface VideoEditingSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const reelBeats = [
  { step: '01', label: '0–2s Hook', desc: 'Visual contrast or sharp opening line to pause the scroll.' },
  { step: '02', label: 'Context', desc: 'Establish the problem, topic, or visual mood concisely.' },
  { step: '03', label: 'Value / Reveal', desc: 'Rhythmic cuts synced to audio with safe-zone captions.' },
  { step: '04', label: 'Clear CTA', desc: 'Simple closing frame prompting the next logical action.' },
];

export function VideoEditingSection({ onSelectProject }: VideoEditingSectionProps) {
  const { ref, visible } = useReveal();
  const baseUrl = import.meta.env.BASE_URL;

  const videoItems = projects.filter((p) => p.showcaseSection === 'video');

  return (
    <section id="video" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left visual preview */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114] p-2.5">
              <div className="relative overflow-hidden rounded-xl bg-zinc-950">
                <img
                  src={`${baseUrl}images/video-reel.jpg`}
                  alt="Dark video editing workspace showing vertical short-form reel frames with amber-orange lighting"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09090B]/85 px-3 py-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
                    <Film className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    9:16 Vertical · Concept Workflow
                  </span>
                </div>
              </div>
            </div>

            {/* 4-Beat framework */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {reelBeats.map((beat) => (
                <div
                  key={beat.step}
                  className="rounded-xl border border-white/[0.07] bg-[#111114] p-3.5"
                >
                  <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold text-[#FF5A1F]">
                    BEAT {beat.step}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">{beat.label}</p>
                  <p className="mt-1 text-[11px] leading-snug text-zinc-400">{beat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right description + concept cards */}
          <div className="lg:col-span-6">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              05 / Video Editing
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Short-form Reels &amp; promotional video concepts.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              I focus on clear pacing, story structure, beat-aligned cuts, and readable mobile
              captions — turning promotional concepts into crisp vertical edits built for modern feeds.
              Live edited showreels will be uploaded here as completed.
            </p>

            <div className="mt-7 space-y-4">
              {videoItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="group flex w-full items-start gap-4 rounded-xl border border-white/[0.08] bg-[#111114] p-5 text-left transition-all hover:border-[#FF5A1F]/45"
                >
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#18181D] text-[#FF5A1F]">
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-white transition-colors group-hover:text-[#FF7A47]">
                        {item.title}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-[#FF5A1F]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {item.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="rounded border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#FF8A5B]">
                        {item.badge}
                      </span>
                      {item.tools.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="font-[family-name:var(--font-mono)] text-[10px] text-zinc-500"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
