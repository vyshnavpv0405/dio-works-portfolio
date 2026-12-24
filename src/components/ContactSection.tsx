import { ArrowUpRight, FileText } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { GitHubIcon } from './SocialIcons';

export function ContactSection() {
  const { ref, visible } = useReveal();
  const pdfUrl = `${import.meta.env.BASE_URL}${siteConfig.resumePath}`;
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div ref={ref} className={`reveal mx-auto max-w-7xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}>
        <div className="grid gap-8 rounded-2xl border border-white/10 bg-[#111114] p-7 sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Find me on GitHub.</h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
              Follow my portfolio updates and explore the project repository. I’m building toward entry-level digital marketing and creative roles.
            </p>
            <p className="mt-3 text-sm text-zinc-400">Direct contact details are not listed publicly at the moment.</p>
          </div>
          <div className="grid gap-3">
            <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#18181D] p-5 transition-colors hover:border-[#FF5A1F]">
              <span className="flex min-w-0 items-center gap-3">
                <GitHubIcon className="h-6 w-6 shrink-0 text-[#FF8A5B]" />
                <span><span className="block font-semibold text-white">GitHub profile</span><span className="block text-sm text-zinc-400">@vyshnavpv0405</span></span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-400 group-hover:text-white" aria-hidden="true" />
            </a>
            <a href={siteConfig.repositoryUrl} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#18181D] p-5 text-sm font-medium text-white transition-colors hover:border-[#FF5A1F]">
              View portfolio repository <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            </a>
            <a href={pdfUrl} download={siteConfig.resumePath} className="flex items-center gap-2 px-2 py-2 text-sm font-medium text-zinc-300 hover:text-white">
              <FileText className="h-4 w-4 text-[#FF8A5B]" aria-hidden="true" /> Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
