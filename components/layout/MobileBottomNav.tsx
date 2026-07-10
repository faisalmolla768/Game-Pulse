"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Plus, Trophy } from "lucide-react";

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed w-[50%] mx-auto inset-x-0 bottom-5 z-50 flex justify-center lg:hidden">
      <div className="flex h-16 w-[92%] max-w-xs items-center justify-center gap-14 rounded-full border border-white/10 bg-[#08131F]/90 shadow-2xl backdrop-blur-xl">
        {/* Home */}
        <Link href="/">
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="relative flex cursor-pointer flex-col items-center"
          >
            {pathname === "/" && (
              <motion.div
                layoutId="mobile-active"
                className="absolute -top-3 h-1 w-8 rounded-full bg-[#BEF264]"
              />
            )}

            <motion.div
              animate={{
                scale: pathname === "/" ? 1.15 : 1,
              }}
              transition={{
                type: "spring",
                stiffness: 400,
              }}
              className={pathname === "/" ? "text-[#BEF264]" : "text-white/50"}
            >
              <Home size={24} />
            </motion.div>
          </motion.div>
        </Link>

        {/* Leaderboard */}
        <Link href="/leaderboard">
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="relative flex cursor-pointer flex-col items-center"
          >
            {pathname === "/leaderboard" && (
              <motion.div
                layoutId="mobile-active"
                className="absolute -top-3 h-1 w-8 rounded-full bg-[#BEF264]"
              />
            )}

            <motion.div
              animate={{
                scale: pathname === "/leaderboard" ? 1.15 : 1,
              }}
              transition={{
                type: "spring",
                stiffness: 400,
              }}
              className={
                pathname === "/leaderboard" ? "text-[#BEF264]" : "text-white/50"
              }
            >
              <Trophy size={24} />
            </motion.div>
          </motion.div>
        </Link>
      </div>
    </nav>
  );
}
