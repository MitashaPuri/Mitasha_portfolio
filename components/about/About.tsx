"use client";

import { motion } from "framer-motion";
import OrbitalBackdrop from "../ui/OrbitalBackdrop";

// mitasha pass key
// bbao iflx kfpr kbfw
const journeyData = [
  {
    year: "2017",
    title: "SSC",
    subtitle: "School Education",
    description:
      "Completed SSC with strong academic performance and developed interest in technology and creativity.",
  },

  {
    year: "2019",
    title: "HSC",
    subtitle: "Higher Secondary Education",
    description:
      "Completed HSC and explored computer science fundamentals and logical problem solving.",
  },

  {
    year: "2019-2023",
    title: "Computer Engineering",
    subtitle: "Savitribai Phule Pune University",
    description:
      "Completed Engineering from Shri Chhatrapati Shivaji Maharaj College of Engineering with CGPA 8.7 and SGPA 8.2.",
  },

  {
    year: "2024-Present",
    title: "Frontend Developer",
    subtitle: "Omfys Technologies",
    description:
      "Working on enterprise-level React and Next.js applications with production deployment, GitHub workflows, APIs and scalable UI systems.",
  },
];

const AboutJourney = () => {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden px-6 py-32"
    >

      <OrbitalBackdrop variant="timeline" className="z-0" />

      {/* SECTION TITLE */}
      <div className="mx-auto mb-24 max-w-4xl text-center">

        <p className="mono-kicker mb-4 tracking-[5px]">
          My Journey
        </p>

        <h2 className="text-4xl font-extrabold md:text-6xl">
          From Student To
          <span className="gradient-text"> Frontend Engineer</span>
        </h2>

      </div>

      {/* TIMELINE */}
      <div className="relative mx-auto max-w-5xl">

        {/* CENTER LINE */}
        <div className="absolute left-1/2 top-0 hidden h-full w-[3px] -translate-x-1/2 mono-section-line md:block" />

        <div className="space-y-20">

          {journeyData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className={`relative flex flex-col items-center md:flex-row ${
                index % 2 === 0
                  ? "md:justify-start"
                  : "md:justify-end"
              }`}
            >

              {/* TIMELINE DOT */}
              <div className="absolute left-1/2 top-10 hidden h-6 w-6 -translate-x-1/2 rounded-full border-4 border-[var(--accent)] bg-[var(--bg)] shadow-[0_0_20px_var(--accent-soft)] md:block" />

              {/* CARD */}
              <div className="glass w-full max-w-md rounded-3xl p-8 backdrop-blur-xl">

                <p className="mb-2 text-sm tracking-[4px] text-[var(--muted)]">
                  {item.year}
                </p>

                <h3 className="mb-2 text-3xl font-bold">
                  {item.title}
                </h3>

                <p className="mb-4 text-lg text-[var(--muted)]">
                  {item.subtitle}
                </p>

                <p className="leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutJourney;
