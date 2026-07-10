"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Play,
  Eye,
  Flame,
  ArrowUpRight,
  Heart,
  MessageCircle,
} from "lucide-react";

export default function HeroMoment() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
      }}
      whileHover={{
        y: -6,
      }}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-[#111827]"
    >
      {/* IMAGE */}

      <div className="relative overflow-hidden">
        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          transition={{
            duration: 0.6,
          }}
        >
          <Image
            src="/images/hero.jpg"
            alt="Moment"
            width={900}
            height={900}
            className="h-115 w-full object-cover"
          />
        </motion.div>

        {/* Dark Gradient */}

        <div className="absolute inset-0 bg-linear-to-t from-[#111827] via-transparent to-transparent" />

        {/* Play Button */}

        <motion.button
          whileHover={{
            scale: 1.1,
          }}
          whileTap={{
            scale: 0.94,
          }}
          animate={{
            boxShadow: [
              "0 0 0px rgba(190,242,100,.3)",
              "0 0 35px rgba(190,242,100,.6)",
              "0 0 0px rgba(190,242,100,.3)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#BEF264] text-black"
        >
          <Play size={38} fill="black" className="translate-x-1" />
        </motion.button>

        {/* Trending Badge */}

        <motion.div
          whileHover={{
            x: 6,
          }}
          className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white"
        >
          <Flame size={16} />
          Trending
        </motion.div>

        {/* Views */}

        <div className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 backdrop-blur-lg">
          <Eye size={18} />

          <span className="space text-sm text-white">12.4K Views</span>
        </div>
      </div>

      {/* CONTENT */}

      <div className="space-y-5 p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <motion.h2
              whileHover={{
                x: 3,
              }}
              className="montserrat text-4xl font-black uppercase leading-tight text-white"
            >
              CLUTCH VICTORY
              <br />
              IN FINAL ROUND
            </motion.h2>

            <p className="mt-4 text-white/55">
              Shared by{" "}
              <span className="font-semibold text-white">@ShadowX</span>
              <span className="mx-2">•</span>
              2h ago
            </p>
          </div>

          <motion.button
            whileHover={{
              rotate: 10,
              scale: 1.08,
            }}
            className="rounded-full border border-[#BEF264]/20 bg-[#BEF264]/10 p-3 text-[#BEF264]"
          >
            <ArrowUpRight size={22} />
          </motion.button>
        </div>

        <p className="max-w-xl text-lg leading-8 text-white/70">
          Hit two consecutive goals without any hesitation in just three
          minutes. One of the most exciting moments of the season so far.
        </p>

        {/* FOOTER */}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex items-center gap-6">
            <motion.div
              whileHover={{
                scale: 1.08,
              }}
              className="flex items-center gap-2"
            >
              <Heart size={20} className="text-[#BEF264]" />

              <span className="space text-white/80">980</span>
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.08,
              }}
              className="flex items-center gap-2"
            >
              <MessageCircle size={20} className="text-sky-400" />

              <span className="space text-white/80">128</span>
            </motion.div>
          </div>

          <motion.div
            whileHover={{
              scale: 1.05,
            }}
            className="rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-2"
          >
            <span className="space text-sm font-medium text-blue-400">
              #Trending
            </span>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}
