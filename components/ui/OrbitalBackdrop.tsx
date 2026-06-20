"use client";

import { motion } from "framer-motion";

type OrbitalBackdropProps = {
  variant?: "hero" | "timeline" | "cards";
  className?: string;
};

const variantMap = {
  hero: {
    centerSize: "h-[420px] w-[420px] md:h-[560px] md:w-[560px]",
    ringSize: "h-[520px] w-[520px] md:h-[720px] md:w-[720px]",
    accentClass:
      "bg-[radial-gradient(circle,rgba(34,211,238,0.18),rgba(34,211,238,0.08)_38%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(34,211,238,0.28),rgba(167,139,250,0.1)_38%,transparent_70%)]",
  },
  timeline: {
    centerSize: "h-[300px] w-[300px] md:h-[460px] md:w-[460px]",
    ringSize: "h-[420px] w-[420px] md:h-[620px] md:w-[620px]",
    accentClass:
      "bg-[radial-gradient(circle,rgba(15,118,110,0.16),rgba(124,58,237,0.07)_40%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(34,211,238,0.16),rgba(167,139,250,0.12)_40%,transparent_72%)]",
  },
  cards: {
    centerSize: "h-[260px] w-[260px] md:h-[380px] md:w-[380px]",
    ringSize: "h-[360px] w-[360px] md:h-[520px] md:w-[520px]",
    accentClass:
      "bg-[radial-gradient(circle,rgba(124,58,237,0.16),rgba(15,118,110,0.08)_42%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(167,139,250,0.2),rgba(34,211,238,0.08)_42%,transparent_72%)]",
  },
} satisfies Record<
  NonNullable<OrbitalBackdropProps["variant"]>,
  {
    centerSize: string;
    ringSize: string;
    accentClass: string;
  }
>;

const OrbitalBackdrop = ({
  variant = "hero",
  className = "",
}: OrbitalBackdropProps) => {
  const config = variantMap[variant];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${config.centerSize} ${config.accentClass}`}
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* <motion.div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border)] ${config.ringSize}`}
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      /> */}

      <motion.div
        className="absolute left-[12%] top-[24%] h-24 w-24 rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[0_0_40px_var(--shadow-color)] backdrop-blur-xl md:h-32 md:w-32"
        animate={{ y: [0, -18, 0], x: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute right-[14%] top-[28%] h-16 w-16 rounded-full bg-[var(--accent-soft)] blur-2xl md:h-24 md:w-24"
        animate={{ y: [0, 16, 0], x: [0, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-[18%] left-[22%] h-20 w-20 rounded-full border border-[var(--border)] bg-[var(--surface-strong)] backdrop-blur-xl md:h-28 md:w-28"
        animate={{ y: [0, 14, 0], x: [0, 10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-x-0 top-1/2 h-px bg-[linear-gradient(to_right,transparent,rgba(34,211,238,0.4),rgba(167,139,250,0.4),transparent)] opacity-60" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-[linear-gradient(to_bottom,transparent,rgba(34,211,238,0.35),rgba(124,58,237,0.35),transparent)] opacity-60" />
    </div>
  );
};

export default OrbitalBackdrop;
