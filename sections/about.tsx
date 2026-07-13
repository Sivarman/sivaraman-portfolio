import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { AvatarPlaceholder } from "@/components/common/avatar-placeholder";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { ABOUT_BIO, EDUCATION, INTERESTS, SITE_CONFIG } from "@/constants";

export function About() {
  return (
    <section id="about" aria-label="About me" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Engineer, builder, lifelong learner"
          description="A closer look at who I am, what drives me, and the kind of software I love to build."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2" y={40}>
            <div className="mx-auto max-w-sm">
              <AvatarPlaceholder className="w-full" />

              <div className="glass-card mt-6 flex items-center gap-3 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-blue-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-white">Location</p>
                  <p className="text-sm text-slate-400">{SITE_CONFIG.location}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-10 lg:col-span-3">
            <Reveal className="flex flex-col gap-4" delay={0.05}>
              {ABOUT_BIO.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-base leading-relaxed text-slate-400 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-500/15 text-purple-400">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {EDUCATION.degree}
                    </p>
                    <p className="text-sm text-slate-400">
                      {EDUCATION.institution}, {EDUCATION.university}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {EDUCATION.duration}
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-center">
                  <p className="text-2xl font-bold text-gradient-static">
                    {EDUCATION.cgpa}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    CGPA
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div>
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
                  <Sparkles className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  Interests &amp; Focus Areas
                </div>
                <div className="flex flex-wrap gap-3">
                  {INTERESTS.map((interest) => (
                    <span
                      key={interest}
                      className="badge transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:text-white"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
