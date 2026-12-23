import { ArrowUpRight } from 'lucide-react';
import { projects, type ProjectItem } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

interface GraphicDesignSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function GraphicDesignSection({ onSelectProject }: GraphicDesignSectionProps) {
  const { ref, visible } = useReveal();
  const baseUrl = import.meta.env.BASE_URL;

  const designItems = projects.filter(
    (p) => p.showcaseSection === 'design' || p.showcaseSection === 'both'
  );

  return (
    <section id="design" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              03 / Graphic Design
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Posters, brochures, visiting cards &amp; brand creatives.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Visual communication exercises built with Canva and Adobe InDesign layout principles.
              Every showcase item is a practice or concept piece.
            </p>
          </div>
          <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
            Click any piece for breakdown
          </span>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {designItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProject(item)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] text-left transition-all duration-300 hover:border-[#FF5A1F]/45 hover:-translate-y-0.5"
            >
              <div className="relative overflow-hidden bg-zinc-950">
                <img
                  src={`${baseUrl}${item.image}`}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#09090B]/85 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#FF7A47]">
                      {item.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-0.5 h-5 w-5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5A1F]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.summary}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                  {item.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-white/10 bg-[#18181D] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-zinc-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
