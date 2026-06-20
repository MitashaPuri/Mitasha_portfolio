// "use client";

// import { Moon, Sun } from "lucide-react";
// import { useTheme } from "next-themes";

// const ThemeToggle = () => {
//   const { theme, setTheme } = useTheme();

//   return (
//     <button
//       onClick={() =>
//         setTheme(theme === "dark" ? "light" : "dark")
//       }
//       className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl transition duration-300 hover:scale-105"
//     >
//       {theme === "dark" ? (
//         <Sun className="h-5 w-5 text-yellow-400" />
//       ) : (
//         <Moon className="h-5 w-5 text-cyan-400" />
//       )}
//     </button>
//   );
// };

// export default ThemeToggle;
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const activeTheme = theme === "system" ? resolvedTheme : theme;

  return (
    <button
      onClick={() =>
        setTheme(activeTheme === "dark" ? "light" : "dark")
      }
      className="glass flex h-12 w-12 items-center justify-center rounded-full transition duration-300 hover:scale-105"
    >
      {activeTheme === "dark" ? (
        <Sun className="h-5 w-5 text-[var(--accent)]" />
      ) : (
        <Moon className="h-5 w-5 text-[var(--accent-2)]" />
      )}
    </button>
  );
};

export default ThemeToggle;
