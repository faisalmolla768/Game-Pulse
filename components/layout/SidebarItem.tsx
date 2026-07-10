"use client";

import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface SidebarItemProps {
  label: string;
  href: string;
  icon: LucideIcon;
  active?: boolean;
}

export default function SidebarItem({
  label,
  href,
  icon: Icon,
  active = false,
}: SidebarItemProps) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{
          x: 5,
        }}
        whileTap={{
          scale: 0.98,
        }}
        className={clsx(
          "group relative flex h-15 items-center overflow-hidden rounded-2xl transition-all duration-300 poppins",
          active ? "bg-[#BEF264]/15" : "hover:bg-white/4",
        )}
      >
        {/* Active Indicator */}

        {active && (
          <motion.div
            layoutId="sidebar-indicator"
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 30,
            }}
            className="absolute left-0 h-10 w-1 rounded-r-full bg-[#BEF264] shadow-[0_0_18px_#BEF264]"
          />
        )}

        {/* Glow */}

        {active && (
          <motion.div
            layoutId="sidebar-glow"
            className="absolute inset-0 bg-linear-to-r from-[#BEF264]/8 to-transparent"
          />
        )}

        {/* Icon */}

        <motion.div
          whileHover={{
            scale: 1.15,
            rotate: -8,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
          }}
          className={clsx(
            "relative z-10 ml-7",
            active ? "text-[#BEF264]" : "text-white/55 group-hover:text-white",
          )}
        >
          <Icon size={22} />
        </motion.div>

        {/* Label */}

        <span
          className={clsx(
            "relative z-10 ml-5 text-lg transition",
            active
              ? "text-[#BEF264] font-semibold"
              : "text-white/60 group-hover:text-white",
          )}
        >
          {label}
        </span>

        {/* Hover Shine */}

        <motion.div
          initial={{
            x: "-120%",
          }}
          whileHover={{
            x: "180%",
          }}
          transition={{
            duration: 0.7,
          }}
          className="absolute top-0 h-full w-14 -skew-x-12 bg-white/5"
        />
      </motion.div>
    </Link>
  );
}
