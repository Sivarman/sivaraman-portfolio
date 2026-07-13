"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Rocket,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { TimelineItem, TimelineType } from "@/types";

const TYPE_CONFIG: Record<
  TimelineType,
  { icon: LucideIcon; color: string; ring: string }
> = {
  education: {
    icon: GraduationCap,
    color: "text-blue-400 bg-blue-500/15",
    ring: "ring-blue-500/30",
  },
  project: {
    icon: Rocket,
    color: "text-purple-400 bg-purple-500/15",
    ring: "ring-purple-500/30",
  },
  hackathon: {
    icon: Trophy,
    color: "text-amber-400 bg-amber-500/15",
    ring: "ring-amber-500/30",
  },
  learning: {
    icon: BookOpen,
    color: "text-emerald-400 bg-emerald-500/15",
    ring: "ring-emerald-500/30",
  },
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative flex flex-col gap-10 pl-2">
      <div
        aria-hidden="true"
        className="absolute left-[23px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/40 via-purple-500/30 to-transparent"
      />

      {items.map((item, index) => {
        const config = TYPE_CONFIG[item.type];
        const Icon = config.icon;

        return (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex gap-6 pl-0"
          >
            <span
              className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ring-4 ring-offset-2 ring-offset-[#050816] ${config.color} ${config.ring}`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>

            <div className="glass-card flex-1 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <span className="badge">{item.date}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-slate-400">
                {item.subtitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
