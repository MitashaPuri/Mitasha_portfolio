"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { navLinks } from "../../constants/navigation";

type Props = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const Sidebar = ({ open, setOpen }: Props) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-[rgba(15,23,42,0.55)] backdrop-blur-sm dark:bg-[rgba(2,6,23,0.7)]"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="glass fixed right-0 top-0 z-50 h-screen w-[280px] p-6"
          >
            <div className="mb-10 flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-3xl text-[var(--text)]"
                aria-label="Close navigation menu"
              >
                <X />
              </button>
            </div>

            <div className="flex flex-col gap-8 text-xl text-[var(--text)]">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="transition hover:opacity-70"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
