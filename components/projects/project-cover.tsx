import Image from "next/image";
import { ProjectImagePlaceholder } from "@/components/projects/project-image-placeholder";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCoverProps {
  project: Project;
  className?: string;
  sizes?: string;
}

export function ProjectCover({ project, className, sizes }: ProjectCoverProps) {
  if (!project.coverImage) {
    return (
      <ProjectImagePlaceholder
        title={project.title}
        gradient={project.gradient}
        className={className}
      />
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br",
        project.gradient,
        className
      )}
    >
      <Image
        src={project.coverImage}
        alt={`${project.title} app screenshot`}
        fill
        sizes={sizes ?? "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
        className="object-cover object-[center_4%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent"
      />
    </div>
  );
}
