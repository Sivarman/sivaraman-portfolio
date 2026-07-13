"use client";

import { useCountUp } from "@/hooks/use-count-up";
import type { Achievement } from "@/types";

export function StatCard({ achievement }: { achievement: Achievement }) {
  const { ref, value } = useCountUp(achievement.value);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="glass-card flex flex-col items-center gap-2 p-8 text-center transition-transform duration-300 hover:-translate-y-1"
    >
      <span className="text-4xl font-bold text-gradient-static sm:text-5xl">
        {value}
        {achievement.suffix}
      </span>
      <span className="text-sm font-medium text-slate-400">{achievement.label}</span>
    </div>
  );
}
