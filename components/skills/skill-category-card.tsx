"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code,
  Database,
  LayoutGrid,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SkillBar } from "@/components/skills/skill-bar";
import type { SkillCategory, SkillIconKey } from "@/types";

const ICON_MAP: Record<SkillIconKey, LucideIcon> = {
  code: Code,
  "layout-grid": LayoutGrid,
  server: Server,
  database: Database,
  "brain-circuit": BrainCircuit,
  wrench: Wrench,
};

export function SkillCategoryCard({ category }: { category: SkillCategory }) {
  const Icon = ICON_MAP[category.icon];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="glass-card group relative flex h-full flex-col gap-6 overflow-hidden p-6 transition-colors duration-300 hover:border-white/20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0"
      />

      <div className="relative flex items-center gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-300">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-semibold text-white">{category.title}</h3>
      </div>

      <div className="relative flex flex-col gap-4">
        {category.skills.map((skill, index) => (
          <SkillBar key={skill.name} skill={skill} delay={index * 0.06} />
        ))}
      </div>
    </motion.div>
  );
}
