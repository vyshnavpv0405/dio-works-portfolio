import { useEffect, useRef } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const focusable = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]') ?? []);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && (document.activeElement === first || !dialogRef.current?.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !dialogRef.current?.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="animate-modal-in relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#111114] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header image */}
        <div className="relative">
          <img
            src={`${baseUrl}${project.image}`}
            alt={project.imageAlt}
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            ref={closeRef}
            aria-label="Close project details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#09090B]/85 text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-5 flex flex-wrap items-center gap-2 sm:left-7">
            <span className="rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/15 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider text-[#FF8A5B] backdrop-blur-sm">
              {project.badge}
            </span>
            <span className="rounded-full border border-white/15 bg-[#09090B]/80 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-300 backdrop-blur-sm">
              {project.category} · {project.year}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h3
              id="modal-project-title"
              className="text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-400 sm:text-base">{project.subtitle}</p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#16161B] p-4 flex gap-3 items-start">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
              <strong className="text-white">Transparency note:</strong> This is a learning brief ({project.badge.toLowerCase()}) illustrated by a concept mockup. It is not a paid client engagement or a record of live results. Listed deliverables describe the project scope; source files will be added when completed and verified.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
                Objective
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.objective}</p>
            </div>
            <div>
              <h4 className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
                Intended Audience
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.audience}</p>
            </div>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
              Proposed process &amp; approach
            </h4>
            <ol className="mt-3 space-y-2.5">
              {project.process.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm text-zinc-300">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#FF5A1F]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
                Planned deliverables / scope
              </h4>
              <ul className="mt-2.5 space-y-2">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-500">
                Tools &amp; focus areas (planned)
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-white/10 bg-[#18181D] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-zinc-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#FF5A1F]/25 bg-[#FF5A1F]/[0.06] p-4">
            <h4 className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#FF8A5B]">
              Learning focus
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">{project.outcomes}</p>
          </div>

          <div className="flex justify-end border-t border-white/[0.08] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-white/15 bg-[#18181D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#FF5A1F]/60"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
