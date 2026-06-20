"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import BackgroundEffects from "../ui/BackgroundEffects";
import OrbitalBackdrop from "../ui/OrbitalBackdrop";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section id="home" className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-6">

      {/* <OrbitalBackdrop variant="hero" className="z-0" /> */}
      <BackgroundEffects />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center"
      >

        {/* SMALL TEXT */}
        <p className="mono-kicker mb-4 tracking-[5px]">
          Welcome To My Portfolio
        </p>

        {/* MAIN HEADING */}
        <h1 className="mb-6 text-5xl font-extrabold leading-tight md:text-7xl lg:text-8xl">
          Hi, I'm{" "}
          <span className="gradient-text">
            Mitasha Puri
          </span>
        </h1>

        {/* TYPING EFFECT */}
        <div className="mb-8 text-xl font-semibold text-[var(--muted)] md:text-3xl">
          <TypeAnimation
            sequence={[
              "Frontend Developer",
              2000,
              "React Developer",
              2000,
              "UI Engineer",
              2000,
              "Creative Thinker",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        {/* DESCRIPTION */}
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
          I build immersive, scalable and futuristic digital
          experiences with React, Next.js, TypeScript and modern UI technologies.
        </p>

        {/* BUTTONS */}
        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <button
            type="button"
            onClick={() => scrollToSection("projects")}
            className="mono-button-primary rounded-full px-8 py-4 font-semibold transition duration-300 hover:scale-105"
          >
            View Projects
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("hire-me")}
            className="mono-button-secondary rounded-full px-8 py-4 font-semibold transition duration-300 hover:scale-105"
          >
            Hire Me
          </button>

        </div>

      </motion.div>
    </section>
  );
};

export default Hero;
