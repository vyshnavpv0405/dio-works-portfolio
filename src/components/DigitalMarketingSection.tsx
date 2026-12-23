import { ArrowUpRight, MessageSquare, Search, TrendingUp } from 'lucide-react';
import { projects, type ProjectItem } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

interface DigitalMarketingSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const iconByProject: Record<string, typeof TrendingUp> = {
  'social-launch-concept': TrendingUp,
  'whatsapp-funnel-study': MessageSquare,
  'seo-competitor-audit': Search,
};

export function DigitalMarketingSection({ onSelectProject }: DigitalMarketingSectionProps) {
  const { ref, visible } = useReveal();

  const marketingItems = projects.filter((p) => p.showcaseSection === 'marketing');

  return (
    <section id="marketing" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
            04 / Digital Marketing
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Strategy concepts &amp; research-first case studies.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Structured marketing blueprints practicing content strategy, audience research,
            WhatsApp inquiry flows, and competitor SEO audits — built honestly without invented metrics.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {marketingItems.map((item, idx) => {
            const Icon = iconByProject[item.id] ?? TrendingUp;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProject(item)}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-6 text-left transition-all duration-300 hover:border-[#FF5A1F]/45"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#18181D] text-[#FF5A1F]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-zinc-500">
                      STUDY 0{idx + 1}
                    </span>
                  </div>

                  <span className="mt-5 inline-block rounded-full border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#FF8A5B]">
                    {item.badge}
                  </span>

                  <h3 className="mt-3 text-xl font-bold text-white transition-colors group-hover:text-[#FF7A47]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-zinc-400">
                    {item.deliverables.length} deliverables mapped
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF5A1F]">
                    Open Case
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Strategy discipline bar */}
        <div className="mt-6 rounded-xl border border-dashed border-white/12 bg-[#0D0D10] p-5 text-sm text-zinc-400">
          <span className="font-semibold text-white">No fabricated stats policy:</span> These studies
          focus on process, structure, and strategic reasoning. Live campaign results, spend, and
          conversion data will only be published after real verified projects.
        </div>
      </div>
    </section>
  );
}
