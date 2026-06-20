// // "use client";

// // import Link from "next/link";
// // import { motion } from "framer-motion";
// // import { navLinks } from "../../constants/navigation";
// // import { HiOutlineMenuAlt3 } from "react-icons/hi";

// // type Props = {
// //   setOpen: React.Dispatch<React.SetStateAction<boolean>>;
// // };

// // const Navbar = ({ setOpen }: Props) => {
// //   return (
// //     <motion.nav
// //       initial={{ y: -80, opacity: 0 }}
// //       animate={{ y: 0, opacity: 1 }}
// //       transition={{ duration: 0.5 }}
// //       className="fixed top-0 z-50 w-full"
// //     >
// //       <div className="glass mx-4 mt-4 flex items-center justify-between rounded-2xl px-8 py-5">
        
// //         {/* LOGO */}
// //         <Link href="/">
// //           <h1 className="text-2xl font-bold gradient-text">
// //             Mitasha.dev
// //           </h1>
// //         </Link>

// //         {/* DESKTOP NAV */}
// //         <div className="hidden gap-8 md:flex">
// //           {navLinks.map((link) => (
// //             <Link
// //               key={link.title}
// //               href={link.href}
// //               className="transition hover:text-cyan-400"
// //             >
// //               {link.title}
// //             </Link>
// //           ))}
// //         </div>

// //         {/* MOBILE MENU */}
// //         <button
// //           className="text-3xl md:hidden"
// //           onClick={() => setOpen(true)}
// //         >
// //           <HiOutlineMenuAlt3 />
// //         </button>
// //       </div>
// //     </motion.nav>
// //   );
// // };

// // export default Navbar;
// "use client";

// import Link from "next/link";
// import { Menu } from "lucide-react";
// import { navLinks } from "../../constants/navigation";
// import ThemeToggle from "../ui/ThemeToggle";

// type Props = {
//   setOpen: React.Dispatch<React.SetStateAction<boolean>>;
// };

// const Navbar = ({ setOpen }: Props) => {
//   return (
//     <header className="fixed top-0 z-50 w-full px-4 py-4">
//       <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-4 shadow-[0_0_30px_rgba(255,255,255,0.05)] backdrop-blur-xl">
//         <Link href="/" className="text-2xl font-extrabold tracking-wide">
//           <span className="text-cyan-400">Mitasha</span>
//           <span className="text-white">.dev</span>
//         </Link>

//         <div className="hidden items-center gap-10 md:flex">
//           {navLinks.map((item) => (
//             <Link
//               key={item.label}
//               href={item.href}
//               className="group relative text-sm font-medium text-gray-700 dark:text-gray-300 transition duration-300 hover:text-cyan-400"
//             >
//               {item.label}
//               <span className="absolute -bottom-2 left-0 h-[2px] w-full origin-left scale-x-0 bg-cyan-400 transition-transform duration-300 group-hover:scale-x-100" />
//             </Link>
//           ))}
//         </div>

//         {/* <div className="hidden md:block"> */}
//         <div className="flex items-center gap-4">
//             <ThemeToggle />
//           <button className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-black transition duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]">
//             Resume
//           </button>
//         </div>

//         <button
//           type="button"
//           onClick={() => setOpen(true)}
//           className="text-white md:hidden"
//           aria-label="Open navigation menu"
//         >
//           <Menu size={28} />
//         </button>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import ThemeToggle from "../ui/ThemeToggle";

const navItems = [
  {
    label: "Home",
    href: "/",
  },

  {
    label: "About",
    href: "#about",
  },

  {
    label: "Experience",
    href: "#experience",
  },

  {
    label: "Projects",
    href: "#projects",
  },

  {
    label: "Hire Me",
    href: "#hire-me",
  },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full px-4 py-5">

      <motion.nav
        initial={{
          y: -100,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.7,
        }}
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-6 py-4 backdrop-blur-2xl transition-all duration-500
          
          ${
            scrolled
              ? "border-[var(--border)] bg-[var(--surface-strong)] shadow-[0_0_40px_var(--shadow-color)]"
              : "border-[var(--border)] bg-[var(--surface)]"
          }
        `}
      >

        {/* LOGO */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-wide"
        >
          <span className="gradient-text">
            Mitasha.dev
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden items-center gap-10 md:flex">

          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative text-sm font-medium text-[var(--muted)] transition duration-300 hover:text-[var(--text)]"
            >
              {item.label}

              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-[var(--text)] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden items-center gap-4 md:flex">

          <ThemeToggle />

          <button className="mono-button-primary rounded-full px-6 py-3 font-semibold transition duration-300 hover:scale-105">
            Resume
          </button>

        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-[var(--text)] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-7 w-7" />
          ) : (
            <Menu className="h-7 w-7" />
          )}
        </button>

      </motion.nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="mx-auto mt-4 max-w-7xl rounded-3xl border border-[var(--border)] bg-[var(--surface-strong)] p-8 backdrop-blur-2xl md:hidden"
        >

          <div className="flex flex-col gap-6">

            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-lg text-[var(--muted)] transition hover:text-[var(--text)]"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-6 flex items-center justify-between">

              <ThemeToggle />

              <button className="mono-button-primary rounded-full px-6 py-3 font-semibold">
                Resume
              </button>

            </div>

          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
