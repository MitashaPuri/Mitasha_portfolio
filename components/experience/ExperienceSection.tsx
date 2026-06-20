"use client";

import { motion } from "framer-motion";
import OrbitalBackdrop from "../ui/OrbitalBackdrop";

const experienceData = [
  {
    title: "Frontend Developer",
    company: "Omfys Technologies",
    duration: "2024 - Present",
   description:
  `Working on enterprise-grade frontend applications using React.js, Next.js, Tailwind CSS and TypeScript. Built scalable onboarding systems, integrated REST APIs, worked on production deployments, GitHub workflows, 
  AI-powered chatbots and AI Agent SDK integrations for intelligent enterprise applications.`,
   skills: [
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "TypeScript",
  "GitHub",
  "REST APIs",
  "Production Deployment",
  "AI Chatbots",
  "OpenAI Integration",
  "AI Agent SDK",
  "Responsive UI",
  "Enterprise Applications",
],
  },
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden px-6 py-32"
    >

      <OrbitalBackdrop variant="cards" className="z-0" />

      {/* TITLE */}
      <div className="mx-auto mb-20 max-w-4xl text-center">

        <p className="mono-kicker mb-4 tracking-[5px]">
          Experience
        </p>

        <h2 className="text-4xl font-extrabold md:text-6xl">
          Building Real World
          <span className="gradient-text"> Enterprise Applications</span>
        </h2>

      </div>

      {/* EXPERIENCE CARD */}
      <div className="mx-auto max-w-6xl">

        {experienceData.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-10 backdrop-blur-xl"
          >

            {/* HEADER */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

              <div>
                <h3 className="text-3xl font-bold">
                  {exp.title}
                </h3>

                <p className="mt-2 text-xl text-[var(--muted)]">
                  {exp.company}
                </p>
              </div>

              <div className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2 text-sm text-[var(--text)]">
                {exp.duration}
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="mt-8 max-w-4xl text-lg leading-relaxed text-[var(--muted)]">
              {exp.description}
            </p>

            {/* SKILLS */}
            <div className="mt-10 flex flex-wrap gap-4">

              {exp.skills.map((skill, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    scale: 1.08,
                  }}
                  className="mono-chip rounded-full px-5 py-3 text-sm font-medium backdrop-blur-xl transition hover:text-[var(--text)]"
                >
                  {skill}
                </motion.div>
              ))}
            </div>

            {/* BOTTOM STATS */}
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">

              <div className="mono-surface rounded-2xl p-6">
                <h4 className="text-4xl font-bold text-[var(--text)]">
                  15+
                </h4>

                <p className="mt-2 text-[var(--muted)]">
                  Production Features Delivered
                </p>
              </div>

              <div className="mono-surface rounded-2xl p-6">
                <h4 className="text-4xl font-bold text-[var(--text)]">
                  35%
                </h4>

                <p className="mt-2 text-[var(--muted)]">
                  Performance Optimised
                </p>
              </div>

              <div className="mono-surface rounded-2xl p-6">
                <h4 className="text-4xl font-bold text-[var(--text)]">
                  100%
                </h4>

                <p className="mt-2 text-[var(--muted)]">
                  Responsive UI Development
                </p>
              </div>

            </div>

          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
