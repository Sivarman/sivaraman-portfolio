"use client";

import { useState } from "react";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectModal } from "@/components/projects/project-modal";
import { PROJECTS } from "@/constants";
import type { Project } from "@/types";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" aria-label="Featured projects" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Things I've built"
          description="A selection of AI-powered, full-stack projects — from hackathon builds to ongoing personal ventures."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08} y={30}>
              <ProjectCard project={project} onViewDetails={setSelectedProject} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
