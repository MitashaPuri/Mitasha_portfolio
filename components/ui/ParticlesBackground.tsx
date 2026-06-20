"use client";

import { motion } from "framer-motion";

const ParticlesBackground = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute left-[8%] top-[18%] h-48 w-48 rounded-full bg-[var(--accent-soft)] blur-3xl"
        animate={{ y: [0, -24, 0], x: [0, 12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute right-[10%] top-[28%] h-36 w-36 rounded-full bg-[var(--accent-2-soft)] blur-3xl"
        animate={{ y: [0, 18, 0], x: [0, -12, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[16%] left-[34%] h-56 w-56 rounded-full bg-[var(--bg-glow)] blur-3xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(15,118,110,0.1),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(124,58,237,0.08),transparent_40%)] dark:bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.1),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(167,139,250,0.08),transparent_40%)]" />
    </div>
  );
};

export default ParticlesBackground;
