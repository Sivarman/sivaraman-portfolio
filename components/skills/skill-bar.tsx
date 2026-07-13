"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/types";

export function SkillBar({ skill, delay = 0 }: { skill: Skill; delay?: number }) {
  return (
    <div className="group/skill">
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-300 transition-colors group-hover/skill:text-white">
          {skill.name}
        </span>
        <span className="text-xs text-slate-400">{skill.level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
        />
      </div>
    </div>
  );
}
