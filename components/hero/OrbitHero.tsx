"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import OrbitalBackdrop from "../ui/OrbitalBackdrop";

const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "AI",
  "Tailwind",
  "OpenAI",
];

const OrbitHero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-6">

      <OrbitalBackdrop variant="cards" className="z-0" />

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[var(--bg)]" />

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-70 dark:bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px)]" />

      {/* GLOW */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--bg-glow)] blur-3xl" />

      {/* OUTER RING */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-[500px] w-[500px] rounded-full border border-[var(--border)]"
      />

      {/* MIDDLE RING */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-[380px] w-[380px] rounded-full border border-[var(--border)]"
      />

      {/* INNER RING */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-[260px] w-[260px] rounded-full border border-[var(--border)]"
      />

      {/* FLOATING TECH BADGES */}
      {techStack.map((tech, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 3 + index,
            repeat: Infinity,
          }}
        className={`absolute rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm text-[var(--text)] backdrop-blur-xl
          ${
            index === 0
              ? "left-[15%] top-[30%]"
              : index === 1
              ? "right-[18%] top-[25%]"
              : index === 2
              ? "bottom-[22%] left-[20%]"
              : index === 3
              ? "bottom-[18%] right-[20%]"
              : index === 4
              ? "left-[10%] top-[60%]"
              : "right-[10%] top-[60%]"
          }`}
        >
          {tech}
        </motion.div>
      ))}

      {/* CENTER CONTENT */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center"
      >

        <p className="mono-kicker mb-4 tracking-[6px]">
          AI Integrated Frontend Engineer
        </p>

        <h1 className="text-5xl font-extrabold leading-tight md:text-7xl lg:text-8xl">
          Mitasha
          <span className="gradient-text"> Puri</span>
        </h1>

        <div className="mt-6 text-2xl font-semibold text-[var(--muted)] md:text-4xl">
          <TypeAnimation
            sequence={[
              "Frontend Developer",
              2000,
              "React Engineer",
              2000,
              "AI UI Builder",
              2000,
              "Creative Technologist",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
          Building immersive enterprise applications, AI integrated systems
          and futuristic frontend experiences using React, Next.js and modern web technologies.
        </p>

        {/* BUTTONS */}
        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <button
            type="button"
            onClick={() => scrollToSection("projects")}
            className="mono-button-primary rounded-full px-8 py-4 font-semibold transition duration-300 hover:scale-105"
          >
            Explore Projects
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("hire-me")}
            className="mono-button-secondary rounded-full px-8 py-4 font-semibold backdrop-blur-xl transition duration-300 hover:scale-105"
          >
            Hire Me
          </button>

        </div>

      </motion.div>
    </section>
  );
};

export default OrbitHero;
