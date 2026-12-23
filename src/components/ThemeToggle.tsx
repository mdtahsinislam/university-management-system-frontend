"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div
        className={cn(
          "h-9 w-9 rounded-xl border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5",
          className
        )}
      />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative h-9 w-9 rounded-xl border flex items-center justify-center transition-all",
        "border-slate-200 dark:border-white/10",
        "bg-white/80 dark:bg-white/5",
        "hover:bg-slate-100 dark:hover:bg-white/10",
        "text-slate-600 dark:text-slate-300",
        "active:scale-95",
        className
      )}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? (
        <Sun className="h-4.5 w-4.5 text-amber-400" size={18} />
      ) : (
        <Moon className="h-4.5 w-4.5 text-indigo-500" size={18} />
      )}
    </button>
  );
}
