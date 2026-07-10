"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Trophy, Plus, ArrowUpRight } from "lucide-react";

import SidebarItem from "./SidebarItem";

const links = [
  {
    label: "Home",
    href: "/",
    icon: Home,
  },
  {
    label: "Leaderboard",
    href: "/leaderboard",
    icon: Trophy,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      className="
    sticky
    top-0
    hidden
    h-screen
    w-72
    shrink-0
    lg:flex
    flex-col
    border-r
    border-white/10
    bg-[#08131F]/80
    backdrop-blur-xl
  "
    >
      {/* Logo */}
      <div className="px-6 pb-6 pt-8">
        <Link href="/">
          <motion.h1
            whileHover={{ scale: 1.03 }}
            className="montserrat text-4xl font-black uppercase italic tracking-tight text-[#BEF264]"
          >
            GamePulse
          </motion.h1>
        </Link>

        <p className="text-sm text-white/40 space">Feel every play.</p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 px-4">
        {links.map((item) => (
          <SidebarItem
            key={item.label}
            label={item.label}
            href={item.href}
            icon={item.icon}
            active={pathname === item.href}
          />
        ))}
      </nav>

      <div className="flex-1" />

      {/* Live Card */}
      <motion.div
        whileHover={{
          y: -6,
          scale: 1.02,
        }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
        }}
        className="group relative mx-5 mb-5 overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-5 transition-all duration-300 hover:border-[#BEF264]/40 hover:shadow-[0_0_40px_rgba(190,242,100,0.18)]"
      >
        {/* Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#BEF264]/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <span className="albert text-xs uppercase tracking-[0.22em] text-white/35">
            LIVE NOW
          </span>

          <div className="relative flex h-6 items-center">
            {/* LIVE Badge */}
            <span
              className="
        space
        absolute
        right-0
        flex
        items-center
        gap-2
        text-xs
        font-medium
        text-red-400

        transition-all
        duration-300

        group-hover:translate-y-2
        group-hover:opacity-0
      "
            >
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />
              LIVE
            </span>

            {/* Hover Arrow */}
            <div
              className="
        absolute
        right-0
        flex
        h-9
        w-9
        items-center
        justify-center
        rounded-full
        border
        border-[#BEF264]/30
        bg-[#BEF264]/10
        text-[#BEF264]

        opacity-0
        translate-y-2
        scale-90

        transition-all
        duration-300

        group-hover:translate-y-0
        group-hover:scale-100
        group-hover:opacity-100

        cursor-pointer
      "
            >
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:rotate-12"
              />
            </div>
          </div>
        </div>

        {/* Teams */}
        <div className="space-y-1">
          <h3 className="poppins text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#BEF264]">
            Mancity
            <span className="mx-2 text-white/35">vs</span>
            RealMadrid
          </h3>

          {/* Score */}
          <motion.p
            whileHover={{
              scale: 1.04,
            }}
            className="montserrat text-4xl font-black tracking-tight text-[#BEF264]"
          >
            3 - 2
          </motion.p>

          <div className="mt-3 flex items-center justify-between">

            <span className="rounded-full bg-red-500/10 px-2.5 py-1 text-[11px] font-medium text-red-400 space text-center">
              1.2K Watching
            </span>
          </div>
        </div>

        {/* Bottom Progress Accent */}
        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#BEF264] transition-all duration-500 group-hover:w-full" />
      </motion.div>
    </motion.aside>
  );
}
