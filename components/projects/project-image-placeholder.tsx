import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectImagePlaceholderProps {
  title: string;
  gradient: string;
  className?: string;
}

export function ProjectImagePlaceholder({
  title,
  gradient,
  className,
}: ProjectImagePlaceholderProps) {
  const initials = title
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  return (
    <div
      role="img"
      aria-label={`${title} preview placeholder`}
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        gradient,
        className
      )}
    >
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-black/10"
      />
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-black/20 blur-2xl"
      />

      <span className="relative select-none text-6xl font-black tracking-tight text-white/25 sm:text-7xl">
        {initials}
      </span>

      <span
        aria-hidden="true"
        className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm"
      >
        <ImageIcon className="h-3 w-3" aria-hidden="true" />
        Placeholder
      </span>
    </div>
  );
}
