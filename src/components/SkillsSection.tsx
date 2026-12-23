import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { skillCategories, stageProgress, type SkillStage } from '../data/skills';
import { useReveal } from '../hooks/useReveal';

const stageBadgeStyles: Record<SkillStage, string> = {
  Practicing: 'border-[#FF5A1F]/35 bg-[#FF5A1F]/10 text-[#FF8A5B]',
  Foundational: 'border-white/15 bg-white/[0.06] text-zinc-200',
  Exploring: 'border-zinc-700 bg-zinc-800/60 text-zinc-300',
  Planned: 'border-dashed border-zinc-600 bg-transparent text-zinc-400',
};

export function SkillsSection() {
  const [selectedTab, setSelectedTab] = useState<string>('all');
  const { ref, visible } = useReveal();

  const categoriesToShow =
    selectedTab === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedTab);

  return (
    <section id="skills" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              02 / Skills &amp; Roadmap
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Current capabilities vs. future specializations.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Honest stage indicators show what I’m practicing today — and what sits on my upcoming
              performance marketing roadmap. No inflated percentage scores.
            </p>
          </div>

          {/* Filter legend */}
          <div className="flex flex-wrap gap-2 text-[11px] font-[family-name:var(--font-mono)]">
            {(['Practicing', 'Foundational', 'Exploring', 'Planned'] as SkillStage[]).map((stage) => (
              <span
                key={stage}
                className={`rounded-full border px-2.5 py-1 ${stageBadgeStyles[stage]}`}
              >
                {stage}
              </span>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-9 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === 'all'}
            onClick={() => setSelectedTab('all')}
            className={`rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
              selectedTab === 'all'
                ? 'border-[#FF5A1F] bg-[#FF5A1F] text-white'
                : 'border-white/10 bg-[#111114] text-zinc-300 hover:border-white/25 hover:text-white'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedTab === cat.id}
              onClick={() => setSelectedTab(cat.id)}
              className={`rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
                selectedTab === cat.id
                  ? 'border-[#FF5A1F] bg-[#FF5A1F] text-white'
                  : 'border-white/10 bg-[#111114] text-zinc-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Category Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {categoriesToShow.map((category) => (
            <div
              key={category.id}
              className={`rounded-2xl border p-6 sm:p-7 ${
                category.isFuture
                  ? 'border-dashed border-white/15 bg-[#0D0D10]'
                  : 'border-white/[0.08] bg-[#111114]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-5">
                <div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  <p className="mt-1.5 text-sm text-zinc-400">{category.subtitle}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider ${
                    category.isFuture
                      ? 'border-zinc-700 bg-zinc-900 text-zinc-300'
                      : 'border-[#FF5A1F]/35 bg-[#FF5A1F]/10 text-[#FF8A5B]'
                  }`}
                >
                  {category.isFuture && <ArrowUpRight className="h-3 w-3" aria-hidden="true" />}
                  {category.statusTag}
                </span>
              </div>

              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {category.items.map((skill) => {
                  const pct = stageProgress[skill.stage];
                  return (
                    <li
                      key={skill.name}
                      className="flex flex-col justify-between rounded-lg border border-white/[0.06] bg-[#16161B]/70 p-3.5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-medium text-zinc-100">{skill.name}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{skill.note}</p>
                      </div>

                      <div className="mt-3.5">
                        <div className="mb-1.5 flex items-center justify-between">
                          <span
                            className={`rounded border px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] ${stageBadgeStyles[skill.stage]}`}
                          >
                            {skill.stage}
                          </span>
                        </div>
                        <div
                          className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]"
                          role="progressbar"
                          aria-label={`${skill.name} proficiency stage: ${skill.stage}`}
                          aria-valuenow={pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className={`h-full rounded-full transition-all duration-700 ${
                              category.isFuture ? 'bg-zinc-500/70' : 'bg-[#FF5A1F]'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
