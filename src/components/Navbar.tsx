"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItemClass = (active: boolean) =>
  [
    "relative rounded-xl px-3 py-2 text-sm font-medium transition",
    active
      ? "bg-white/10 text-white ring-1 ring-white/20"
      : "text-zinc-300 hover:bg-white/5 hover:text-white ring-1 ring-transparent",
  ].join(" ");

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500/30 via-sky-500/30 to-purple-500/30 ring-1 ring-white/10" />
          <div>
            <div className="text-sm font-semibold text-white/90">Student Management</div>
            <div className="text-xs text-zinc-400">Supabase + Next.js</div>
          </div>
        </div>

        <nav className="flex items-center gap-2">
          <Link className={navItemClass(pathname === "/")} href="/">
            Dashboard
          </Link>
          <Link className={navItemClass(pathname === "/students")} href="/students">
            Students
          </Link>
        </nav>
      </div>
    </header>
  );
}

