import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { SkillCategoryCard } from "@/components/skills/skill-category-card";
import { SKILL_CATEGORIES } from "@/constants";

export function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills and technologies"
      className="relative py-28"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          description="A toolkit built across full-stack development, AI systems, and the infrastructure that ties them together."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.06} y={24}>
              <SkillCategoryCard category={category} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
