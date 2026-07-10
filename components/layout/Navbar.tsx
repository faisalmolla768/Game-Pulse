"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const pages = {
  "/": {
    title: "Home",
    subtitle: "Follow every exciting moment in real time.",
  },
  "/trending": {
    title: "Trending",
    subtitle: "See what's exciting fans the most.",
  },
  "/live": {
    title: "Live Games",
    subtitle: "Catch every play as it happens.",
  },
  "/leaderboard": {
    title: "Leaderboard",
    subtitle: "The biggest moments ranked by fan hype.",
  },
  "/profile": {
    title: "Profile",
    subtitle: "Your fan profile and activity.",
  },
};

export default function Navbar() {
  const pathname = usePathname();

  const current = pages[pathname as keyof typeof pages] ?? {
    title: "GamePulse",
    subtitle: "Experience every moment.",
  };

  const [notificationOpen, setNotificationOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const notificationRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target as Node)
      ) {
        setNotificationOpen(false);
      }

      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);

    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="sticky top-0 z-40 bg-[#0F172A]/80 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        {/* LEFT */}

        <div className="flex flex-col">
          {/* Mobile Logo */}
          <Link href="/" className="lg:hidden">
            <motion.h1
              whileHover={{ scale: 1.03 }}
              className="montserrat text-2xl font-black uppercase italic tracking-tight text-[#BEF264]"
            >
              GamePulse
            </motion.h1>
          </Link>

          {/* Desktop Page Title */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:flex lg:flex-col"
          >
            <h1 className="montserrat text-2xl font-bold text-white">
              {current.title}
            </h1>

            <p className="mt-1 text-xs text-white/45 space">
              {current.subtitle}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Premium Divider */}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
    </motion.header>
  );
}
