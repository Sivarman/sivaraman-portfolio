import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { StatCard } from "@/components/common/stat-card";
import { ACHIEVEMENTS } from "@/constants";

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-label="Achievements and statistics"
      className="relative py-28"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Achievements"
          title="Progress by the numbers"
          description="A snapshot of the projects, technologies, and hours invested in becoming a better engineer."
        />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {ACHIEVEMENTS.map((achievement, index) => (
            <Reveal key={achievement.label} delay={index * 0.08} y={20}>
              <StatCard achievement={achievement} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
