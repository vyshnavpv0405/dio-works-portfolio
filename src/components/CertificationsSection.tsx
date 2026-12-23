import { Award, Clock, ExternalLink } from 'lucide-react';
import { certifications } from '../data/certifications';
import { useReveal } from '../hooks/useReveal';

export function CertificationsSection() {
  const { ref, visible } = useReveal();

  return (
    <section id="certifications" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
            07 / Certifications
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Verified credentials added as earned.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            I only list verified certificates with proof links once completed. Below is my active
            certification tracker — no placeholder badges pretending to be earned credentials.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => {
            const isVerified = cert.status === 'Verified';
            return (
              <div
                key={cert.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 ${
                  isVerified
                    ? 'border-[#FF5A1F]/40 bg-[#111114]'
                    : 'border-dashed border-white/15 bg-[#0D0D10]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${
                        isVerified
                          ? 'border-[#FF5A1F]/40 bg-[#FF5A1F]/15 text-[#FF5A1F]'
                          : 'border-white/10 bg-[#15151A] text-zinc-400'
                      }`}
                    >
                      {isVerified ? (
                        <Award className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Clock className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider ${
                        cert.status === 'Verified'
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                          : cert.status === 'In Progress'
                            ? 'border-[#FF5A1F]/35 bg-[#FF5A1F]/10 text-[#FF8A5B]'
                            : 'border-zinc-700 text-zinc-400'
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-white">{cert.title}</h3>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] text-zinc-500">
                    {cert.issuer}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">{cert.focus}</p>
                </div>

                {isVerified && cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5A1F] hover:text-[#FF7A47]"
                  >
                    Verify Credential
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-5 border-t border-white/[0.06] pt-3 font-[family-name:var(--font-mono)] text-[10px] text-zinc-500">
                    Pending verification link
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
