import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, type ProjectCategory, type ProjectItem } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const filters: Array<'All' | ProjectCategory> = [
  'All',
  'Digital Marketing',
  'Graphic Design',
  'Video Editing',
  'Brand Identity',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const { ref, visible } = useReveal();
  const baseUrl = import.meta.env.BASE_URL;

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              Project Archive
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Selected creative &amp; marketing concepts.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Learning briefs and concept mockups organized by discipline. Each includes its objective, audience, proposed approach and deliverable scope.
            </p>
          </div>
          <p className="font-[family-name:var(--font-mono)] text-xs text-zinc-500">
            Showing {filtered.length} of {projects.length} items
          </p>
        </div>

        {/* Filter pills */}
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {filters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#09090B]'
                    : 'border-white/10 bg-[#111114] text-zinc-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] transition-all duration-300 hover:border-[#FF5A1F]/45"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex h-full flex-col text-left"
              >
                <div className="relative overflow-hidden bg-zinc-950">
                  <img
                    src={`${baseUrl}${project.image}`}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-white/15 bg-[#09090B]/85 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-zinc-200 backdrop-blur-sm">
                      {project.badge}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#FF8A5B]">
                      {project.category} · {project.year}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-white transition-colors group-hover:text-[#FF7A47]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3.5 text-xs font-medium text-zinc-300">
                    <span>Read details</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5A1F]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
