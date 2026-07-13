"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Circle,
  ImageIcon,
  Layers,
  ListChecks,
  Map,
  Puzzle,
  Sparkles,
} from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { ProjectCover } from "@/components/projects/project-cover";
import { GithubLinkButton, PreviewLinkButton } from "@/components/projects/project-links";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const isRealScreenshot = (src: string) => src.startsWith("/");

function screenshotLabel(src: string) {
  const filename = src.split("/").pop() ?? "";
  const name = filename.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ");
  return name
    .split(" ")
    .map((word) =>
      word.toLowerCase() === "ai" ? "AI" : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function ModalSection({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Layers;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
        <Icon className="h-4 w-4 text-blue-400" aria-hidden="true" />
        {title}
      </h3>
      {children}
    </section>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [displayed, setDisplayed] = useState<Project | null>(project);
  if (project !== null && project !== displayed) {
    setDisplayed(project);
  }

  const titleId = displayed
    ? `project-modal-title-${displayed.id}`
    : "project-modal-title";

  return (
    <Modal isOpen={project !== null} onClose={onClose} titleId={titleId}>
      {displayed ? (
        <div className="flex flex-col">
          <ProjectCover
            project={displayed}
            className="h-56 w-full rounded-t-3xl"
            sizes="768px"
          />

          <div className="flex flex-col gap-8 p-6 sm:p-8">
            <header className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 id={titleId} className="text-2xl font-bold text-white sm:text-3xl">
                  {displayed.title}
                </h2>
                {displayed.statusLabel ? (
                  <span className="badge">{displayed.statusLabel}</span>
                ) : null}
              </div>
              <p className="text-base text-slate-400">{displayed.tagline}</p>

              <div className="flex flex-wrap gap-3 pt-2">
                <GithubLinkButton project={displayed} />
                <PreviewLinkButton project={displayed} />
              </div>
            </header>

            <ModalSection icon={Layers} title="Overview">
              <p className="text-sm leading-relaxed text-slate-400">
                {displayed.overview}
              </p>
            </ModalSection>

            <ModalSection icon={Puzzle} title="Architecture">
              <p className="text-sm leading-relaxed text-slate-400">
                {displayed.architecture}
              </p>
            </ModalSection>

            <ModalSection icon={ListChecks} title="Key Features">
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {displayed.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-sm text-slate-300"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </ModalSection>

            <ModalSection icon={Sparkles} title="Challenges Solved">
              <ul className="flex flex-col gap-2">
                {displayed.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-2 text-sm leading-relaxed text-slate-400"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400"
                    />
                    {challenge}
                  </li>
                ))}
              </ul>
            </ModalSection>

            <ModalSection icon={Layers} title="Technology">
              <div className="flex flex-wrap gap-2">
                {displayed.techStack.map((tech) => (
                  <span key={tech} className="badge">
                    {tech}
                  </span>
                ))}
              </div>
            </ModalSection>

            <ModalSection icon={Sparkles} title="Screenshots">
              {displayed.screenshots.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-10 text-center text-sm text-slate-400">
                  <ImageIcon className="h-5 w-5 text-slate-500" aria-hidden="true" />
                  Screenshots coming soon
                </div>
              ) : isRealScreenshot(displayed.screenshots[0]) ? (
                <div
                  className={cn(
                    "grid gap-3",
                    displayed.screenshotOrientation === "portrait"
                      ? "grid-cols-2 sm:grid-cols-4"
                      : "grid-cols-1 sm:grid-cols-3"
                  )}
                >
                  {displayed.screenshots.map((shot) => (
                    <div
                      key={shot}
                      className={cn(
                        "relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-white/20",
                        displayed.screenshotOrientation === "portrait"
                          ? "aspect-[9/19.5]"
                          : "aspect-video"
                      )}
                    >
                      <Image
                        src={shot}
                        alt={`${displayed.title} — ${screenshotLabel(shot)} screenshot`}
                        fill
                        sizes={
                          displayed.screenshotOrientation === "portrait"
                            ? "(min-width: 640px) 180px, 45vw"
                            : "(min-width: 640px) 240px, 90vw"
                        }
                        className="object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {displayed.screenshots.map((shot, index) => (
                    <div
                      key={shot}
                      role="img"
                      aria-label={`${displayed.title} screenshot placeholder ${index + 1}`}
                      className="flex aspect-video flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] text-xs text-slate-400 transition-colors duration-300 hover:border-white/20 hover:text-slate-400"
                    >
                      <ImageIcon className="h-4 w-4" aria-hidden="true" />
                      Screenshot {index + 1}
                    </div>
                  ))}
                </div>
              )}
            </ModalSection>

            <ModalSection icon={Map} title="Future Roadmap">
              <ul className="flex flex-col gap-2">
                {displayed.roadmap.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-2 text-sm text-slate-400"
                  >
                    {item.done ? (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-slate-600" aria-hidden="true" />
                    )}
                    <span className={item.done ? "text-slate-300" : ""}>{item.label}</span>
                  </li>
                ))}
              </ul>
            </ModalSection>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
