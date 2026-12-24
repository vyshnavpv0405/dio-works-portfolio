import { Download, FileText, MapPin, Printer } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function ResumeSection() {
  const { ref, visible } = useReveal();
  const baseUrl = import.meta.env.BASE_URL;
  const pdfUrl = `${baseUrl}${siteConfig.resumePath}`;

  return (
    <section id="resume" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111114]">
          <div className="grid lg:grid-cols-12">
            {/* Left summary */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
                  Resume &amp; CV
                </p>
                <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                  Download my CV.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  A one-page overview of my retail experience, ongoing diploma, creative learning, and practice portfolio.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={pdfUrl}
                  download="Vyshnav-PV-Dio-Works-CV.pdf"
                  className="inline-flex items-center gap-2 rounded-md bg-[#FF5A1F] px-5 py-3 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#FF713E]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CV (PDF)
                </a>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#18181D] px-4 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Printer className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                  Open / Print
                </a>
              </div>
            </div>

            {/* Right crisp document preview */}
            <div className="border-t border-white/[0.08] bg-[#0B0B0E] p-7 sm:p-10 lg:col-span-7 lg:border-t-0 lg:border-l">
              <div className="mx-auto max-w-lg rounded-xl border border-white/10 bg-[#141418] p-6 shadow-xl">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{siteConfig.ownerName}</h3>
                    <p className="mt-0.5 text-xs font-medium text-[#FF8A5B]">
                      {siteConfig.brandName} · Aspiring Digital Marketer
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-zinc-400">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {siteConfig.location}
                    </p>
                  </div>
                  <FileText className="h-6 w-6 shrink-0 text-[#FF5A1F]" aria-hidden="true" />
                </div>

                <div className="mt-4 space-y-4 text-xs leading-relaxed">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-500">
                      Objective
                    </p>
                    <p className="mt-1 text-zinc-300">
                      Seeking to build a career in digital marketing and creative strategy, progressing toward performance marketing.
                    </p>
                  </div>

                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-500">Background</p>
                    <p className="mt-1 text-zinc-300">Electronics retail sales experience · Ongoing diploma in Graphic Design, Video Editing &amp; Digital Marketing</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-500">
                        Active Skills
                      </p>
                      <ul className="mt-1 space-y-0.5 text-zinc-300">
                        <li>• Content &amp; Social Strategy</li>
                        <li>• SEO &amp; Research Basics</li>
                        <li>• Canva &amp; Adobe InDesign</li>
                        <li>• Short-Form Reels Editing</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-500">
                        Learning Next
                      </p>
                      <ul className="mt-1 space-y-0.5 text-zinc-400">
                        <li>• Meta &amp; Google Ads</li>
                        <li>• GA4 &amp; Tag Manager</li>
                        <li>• Conversion Tracking</li>
                        <li>• Marketing Automation</li>
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-white/[0.08] pt-3 font-[family-name:var(--font-mono)] text-[10px] text-zinc-500">
                    GitHub and portfolio links are included. Direct contact details are kept private.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
