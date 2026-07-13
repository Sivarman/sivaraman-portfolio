import { ExternalLink, Lock } from "lucide-react";
import { GithubIcon } from "@/components/common/icons";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface LinkButtonProps {
  project: Project;
  /** Compact renders an icon-only circular button (project cards); the
   * default renders a full pill button with a text label (project modal). */
  compact?: boolean;
}

const iconButtonClass =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm transition-all duration-300";
const textButtonClass =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300";

export function GithubLinkButton({ project, compact = false }: LinkButtonProps) {
  if (!project.github) return null;

  if (project.githubPrivate) {
    return (
      <button
        type="button"
        disabled
        title="This repository is private"
        aria-label={
          compact ? `${project.title} GitHub repository is private` : undefined
        }
        className={cn(
          compact ? iconButtonClass : textButtonClass,
          "cursor-not-allowed border-white/5 bg-white/[0.02] text-slate-600"
        )}
      >
        <Lock className="h-4 w-4" aria-hidden="true" />
        {!compact && "Private Repository"}
      </button>
    );
  }

  return (
    <a
      href={project.github}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={compact ? `${project.title} GitHub repository` : undefined}
      className={cn(
        compact ? iconButtonClass : textButtonClass,
        "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white hover:-translate-y-0.5"
      )}
    >
      <GithubIcon className="h-4 w-4" aria-hidden="true" />
      {!compact && "View Code"}
    </a>
  );
}

export function PreviewLinkButton({ project, compact = false }: LinkButtonProps) {
  if (project.liveDemo) {
    return (
      <a
        href={project.liveDemo}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={compact ? `${project.title} live preview` : undefined}
        className={cn(
          compact
            ? cn(
                iconButtonClass,
                "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white hover:-translate-y-0.5"
              )
            : "btn-primary !px-4 !py-2.5 text-sm"
        )}
      >
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
        {!compact && "Preview"}
      </a>
    );
  }

  return (
    <button
      type="button"
      disabled
      title="Live preview coming soon"
      aria-label={compact ? `${project.title} live preview coming soon` : undefined}
      className={cn(
        compact
          ? "inline-flex h-10 shrink-0 cursor-not-allowed items-center justify-center rounded-full border border-white/5 bg-white/[0.02] px-3 text-xs text-slate-600"
          : cn(textButtonClass, "cursor-not-allowed border-white/5 bg-white/[0.02] text-slate-600")
      )}
    >
      {compact ? "Coming soon" : "Preview Coming Soon"}
    </button>
  );
}
