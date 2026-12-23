import { ArrowUp } from 'lucide-react';
import { navItems, siteConfig } from '../data/siteConfig';
import { Logo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#070709] py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Logo />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-400">
              “{siteConfig.tagline}” — Personal learning portfolio of {siteConfig.ownerName} ({siteConfig.location}).
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-400">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.brandName} · {siteConfig.ownerName}. Concept &amp; practice projects
            are clearly labeled without fabricated client metrics.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-zinc-400 transition-colors hover:text-[#FF5A1F]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
