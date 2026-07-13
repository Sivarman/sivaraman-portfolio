import { Award, BadgeCheck, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { CERTIFICATIONS } from "@/constants";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-label="Certifications"
      className="relative py-28"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified credentials"
          description="Formal recognition of problem-solving and technical proficiency."
        />

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => (
            <Reveal key={cert.title} delay={index * 0.08} y={20}>
              <div className="glass-card group flex items-start gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-300">
                  <Award className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-white">
                      {cert.title}
                    </h3>
                    <BadgeCheck
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-label="Verified"
                    />
                  </div>
                  <p className="text-sm text-slate-400">{cert.issuer}</p>
                  <p className="text-xs text-slate-400">{cert.date}</p>
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                    >
                      View Credential
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
