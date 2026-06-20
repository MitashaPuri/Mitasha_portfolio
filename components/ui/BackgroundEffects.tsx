"use client";

import { motion } from "framer-motion";

const bubbles = [
  {
    size: 120,
    left: "10%",
    top: "20%",
    duration: 8,
  },
  {
    size: 80,
    left: "75%",
    top: "30%",
    duration: 10,
  },
  // {
  //   size: 140,
  //   left: "40%",
  //   top: "70%",
  //   duration: 12,
  // },
  {
    size: 100,
    left: "85%",
    top: "75%",
    duration: 9,
  },
  {
    size: 60,
    left: "20%",
    top: "80%",
    duration: 7,
  },
];

const BackgroundEffects = () => {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10">

      {/* FLOATING BUBBLES */}
      {bubbles.map((bubble, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[0_0_40px_var(--shadow-color)]"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: bubble.left,
            top: bubble.top,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* TOP GLOW */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute left-[-120px] top-[-120px] h-[350px] w-[350px] rounded-full bg-[var(--accent-soft)] blur-3xl"
      />

      {/* BOTTOM GLOW */}
      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute bottom-[-120px] right-[-120px] h-[350px] w-[350px] rounded-full bg-[var(--accent-2-soft)] blur-3xl"
      />

      {/* CENTER GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--bg-glow)] blur-3xl"
      />

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-60 dark:bg-[linear-gradient(rgba(148,163,184,0.09)_1px,transparent_1px),linear-gradient(to_right,rgba(148,163,184,0.09)_1px,transparent_1px)]" />
    </div>
  );
};

export default BackgroundEffects;
