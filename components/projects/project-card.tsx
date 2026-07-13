"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { ProjectCover } from "@/components/projects/project-cover";
import { GithubLinkButton, PreviewLinkButton } from "@/components/projects/project-links";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

export function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="glass-card group flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-white/20"
    >
      <ProjectCover
        project={project}
        className="h-48 w-full transition-transform duration-500 group-hover:scale-[1.03]"
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
      />

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{project.tagline}</p>
          </div>
          {project.status === "in-progress" ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {project.statusLabel ?? "In Progress"}
            </span>
          ) : null}
        </div>

        <p className="line-clamp-3 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="badge">
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 ? (
            <span className="badge">+{project.techStack.length - 4} more</span>
          ) : null}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-4">
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="btn-secondary flex-1 !px-4 !py-2.5 text-sm"
          >
            View Details
          </button>
          <GithubLinkButton project={project} compact />
          <PreviewLinkButton project={project} compact />
        </div>
      </div>
    </motion.article>
  );
}
