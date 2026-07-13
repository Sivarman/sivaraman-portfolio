import { Briefcase, CalendarDays, CheckCircle2, MapPin } from "lucide-react";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Timeline } from "@/components/common/timeline";
import { EXPERIENCE, TIMELINE } from "@/constants";

export function Experience() {
  return (
    <section id="experience" aria-label="Experience and journey" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've applied my skills"
          description="Hands-on engineering work, and the journey that shaped it."
        />

        <div className="flex flex-col gap-10">
          {EXPERIENCE.map((role) => (
            <Reveal key={role.role} y={30}>
              <div className="glass-panel p-6 sm:p-8">
                <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-300">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white sm:text-xl">
                        {role.role}
                      </h3>
                      <p className="text-sm text-slate-400">{role.organization}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 text-sm text-slate-400 sm:items-end">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      {role.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {role.location}
                    </span>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {role.summary}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {role.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="mb-10 text-center text-2xl font-bold text-white sm:text-3xl">
              My <span className="text-gradient-static">Journey</span>
            </h3>
          </Reveal>
          <div className="mx-auto max-w-3xl">
            <Timeline items={TIMELINE} />
          </div>
        </div>
      </div>
    </section>
  );
}
