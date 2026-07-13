"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { AuroraBackground } from "@/components/common/aurora-background";
import { GridBackground } from "@/components/common/grid-background";
import { ParticleField } from "@/components/common/particle-field";
import { ROTATING_TITLES, SITE_CONFIG, SOCIAL_LINKS } from "@/constants";
import { useTypewriter } from "@/hooks/use-typewriter";
import { scrollToId } from "@/lib/utils";

const githubLink = SOCIAL_LINKS.find((s) => s.label === "GitHub");
const linkedinLink = SOCIAL_LINKS.find((s) => s.label === "LinkedIn");

export function Hero() {
  const typedTitle = useTypewriter({ words: ROTATING_TITLES });

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-24"
    >
      <GridBackground />
      <AuroraBackground />
      <ParticleField density={70} />

      <div className="section-container relative z-10 flex flex-col items-center gap-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="badge"
        >
          <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse-slow rounded-full bg-emerald-400" />
          Open to Software Engineering &amp; AI opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Hi, I&apos;m{" "}
          <span className="text-gradient bg-[length:200%_auto]">
            {SITE_CONFIG.name}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex h-9 items-center text-xl font-medium text-slate-300 sm:text-2xl md:text-3xl"
        >
          <span aria-live="polite" className="inline-flex items-center">
            {typedTitle}
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-6 w-[2px] animate-pulse-slow bg-purple-400 sm:h-7"
            />
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-balance text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          CS Engineering student at MIT, Anna University, building AI-powered
          products with Next.js, FastAPI, LangGraph, and Gemini AI —
          engineering software that combines thoughtful design with robust
          systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollToId("#projects")}
            className="btn-primary"
          >
            View Projects
          </button>
          <a href={SITE_CONFIG.resumeUrl} download className="btn-secondary">
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 pt-2"
        >
          {githubLink ? (
            <a
              href={githubLink.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 hover:text-white"
            >
              <githubLink.icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ) : null}
          {linkedinLink ? (
            <a
              href={linkedinLink.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 hover:text-white"
            >
              <linkedinLink.icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ) : null}
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToId("#about")}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-slate-400 transition-colors hover:text-white"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </motion.span>
      </motion.button>
    </section>
  );
}
