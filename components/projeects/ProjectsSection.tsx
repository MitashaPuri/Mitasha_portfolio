"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import OrbitalBackdrop from "../ui/OrbitalBackdrop";

type ViewMode = "overview" | "deepDive";

type Project = {
  title: string;
  category: string;
  overview: string;
  highlights: string[];
  deepDive: string[];
  tech: string[];
  result: string;
};

const projects: Project[] = [
  {
    title: "Real-Time Workforce Management System",
    category: "Enterprise Operations Platform",
    overview:
      "A real-time workforce platform built to manage attendance, access control, and role-based administration with low-latency updates.",
    highlights: [
      "Event-driven attendance flow",
      "Single-session login protection",
      "RBAC for admin, manager, and user roles",
      "Interactive dashboards with live reporting",
    ],
    deepDive: [
      "Built around Kafka producer and consumer workflows for real-time updates.",
      "Used Redis to prevent concurrent logins and protect active sessions.",
      "Designed a user management module with CRUD, password reset, and recovery flows.",
      "Optimized the REST layer with caching and efficient state handling.",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Kafka",
      "Redis",
      "MUI",
      "ApexCharts",
    ],
    result: "Production-grade workflow and dashboard experience",
  },
  {
    title: "Enterprise Onboarding Management System",
    category: "Workflow Automation Platform",
    overview:
      "A multi-step onboarding experience designed to simplify complex employee intake and keep long forms reliable, validated, and resumable.",
    highlights: [
      "10-step onboarding flow",
      "80+ fields with nested JSON payloads",
      "Step-level validation and dynamic forms",
      "Refresh-safe persistence and resubmission",
    ],
    deepDive: [
      "Built dynamic form rendering for complex onboarding data entry.",
      "Implemented file upload handling and payload transformation.",
      "Added persistence so the form could survive refreshes and edits.",
      "Reduced unnecessary requests using debounce and throttle patterns.",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "REST APIs",
      "Multi-Step Forms",
      "Form Validation",
      "State Persistence",
    ],
    result: "Reduced friction in a high-field onboarding journey",
  },
];

const ProjectsSection = () => {
  const [activeViews, setActiveViews] = useState<Record<number, ViewMode>>({
    0: "overview",
    1: "overview",
  });

  const setView = (index: number, view: ViewMode) => {
    setActiveViews((current) => ({
      ...current,
      [index]: view,
    }));
  };

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden px-6 py-32 scroll-mt-32"
    >
      <OrbitalBackdrop variant="cards" className="z-0" />

      <div className="mx-auto mb-24 max-w-4xl text-center">
        <p className="mono-kicker mb-4 tracking-[5px]">Selected Work</p>
        <h2 className="text-4xl font-extrabold md:text-6xl">
          Overview first,
          <span className="gradient-text"> deep dive on request</span>
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
          A curated selection of work I can share publicly. Confidential office
          projects are summarized at a high level, with the focus kept on
          problem, contribution, and impact.
        </p>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
        {projects.map((project, index) => {
          const isDeepDive = activeViews[index] === "deepDive";

          return (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 backdrop-blur-xl"
            >
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-[var(--accent-soft)] blur-3xl" />
                <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-[var(--accent-2-soft)] blur-3xl" />
              </div>

              <div className="relative z-10">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="mono-chip mb-6 inline-flex rounded-full px-4 py-2 text-sm">
                      {project.category}
                    </div>
                    <h3 className="text-3xl font-bold">{project.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
                      {project.overview}
                    </p>
                  </div>

                  <div className="max-w-xs rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-left sm:text-right">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                      Public case study
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      Deep implementation notes are kept private, so the focus
                      stays on what I built and why it mattered.
                    </p>
                  </div>
                </div>

                <div className="mt-8 inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-strong)] p-1">
                  <button
                    type="button"
                    onClick={() => setView(index, "overview")}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                      !isDeepDive
                        ? "bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent-soft)]"
                        : "text-[var(--muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => setView(index, "deepDive")}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                      isDeepDive
                        ? "bg-[var(--accent-2)] text-white shadow-lg shadow-[var(--accent-2-soft)]"
                        : "text-[var(--muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    Deep Dive
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={isDeepDive ? "deepDive" : "overview"}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6"
                  >
                    {!isDeepDive ? (
                      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-5">
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                          Quick overview
                        </p>
                        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                          {project.highlights.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-5">
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                          Deep dive
                        </p>
                        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                          {project.deepDive.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent-2)]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <div
                      key={tech}
                      className="mono-chip rounded-full px-4 py-2 text-sm"
                    >
                      {tech}
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-6">
                  <span className="mono-chip rounded-full px-4 py-2 text-sm">
                    {project.result}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setView(index, isDeepDive ? "overview" : "deepDive")
                    }
                    className="mono-button-primary rounded-full px-6 py-3 font-semibold transition duration-300 hover:scale-105"
                  >
                    {isDeepDive ? "Show Overview" : "See Deep Dive"}
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
