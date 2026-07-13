import type { ComponentType, SVGProps } from "react";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export type SkillCategoryId =
  | "programming"
  | "frontend"
  | "backend"
  | "databases"
  | "ai"
  | "tools";

export interface Skill {
  name: string;
  level: number; // 0-100, used for animated bars/hover affordance
}

export type SkillIconKey =
  | "code"
  | "layout-grid"
  | "server"
  | "database"
  | "brain-circuit"
  | "wrench";

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  icon: SkillIconKey;
  skills: Skill[];
}

export type ProjectStatus = "live" | "in-progress";

export interface ProjectRoadmapItem {
  label: string;
  done: boolean;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  overview: string;
  architecture: string;
  challenges: string[];
  features: string[];
  techStack: string[];
  github?: string;
  githubPrivate?: boolean;
  liveDemo?: string;
  status: ProjectStatus;
  statusLabel?: string;
  featured: boolean;
  roadmap: ProjectRoadmapItem[];
  /** Real cover image path (e.g. "/projects/x/cover.png"). Falls back to the
   * generated gradient placeholder when unset. */
  coverImage?: string;
  /** Real screenshot paths (root-relative, start with "/"). An empty array
   * means no real screenshots exist yet — rendered as an honest "coming
   * soon" notice. Legacy non-path sentinel strings (e.g. "placeholder-1")
   * still render the original placeholder tiles. */
  screenshots: string[];
  /** Aspect ratio used for the modal screenshot gallery when screenshots
   * are real images. Mobile app screenshots are tall/portrait; web app
   * screenshots are wide/landscape. */
  screenshotOrientation?: "landscape" | "portrait";
  gradient: string;
}

export type TimelineType = "education" | "project" | "hackathon" | "learning";

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  type: TimelineType;
}

export interface Achievement {
  label: string;
  value: number;
  suffix?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  date: string;
  location: string;
  summary: string;
  contributions: string[];
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
