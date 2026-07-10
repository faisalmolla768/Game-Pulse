"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Users, Clock3, Radio, ArrowUpRight } from "lucide-react";
import LiveViewerModal from "../modals/LiveViewer";

export default function LiveMatchCard() {
  const [viewerOpen, setViewerOpen] = useState(false);

  return (
    <>
      <motion.section
        initial={{
          opacity: 0,
          x: 40,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 0.6,
          delay: 0.15,
        }}
        whileHover={{
          y: -6,
        }}
        className="
          group
          relative
          overflow-hidden
          rounded-[30px]
          border
          border-white/10
          bg-[#121C2C]
        "
      >
        {/* Background */}

        <img
          src="https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?q=80&w=1600&auto=format&fit=crop"
          alt=""
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
            transition
            duration-700
            group-hover:scale-105
          "
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-black/70" />

        <div className="absolute inset-0 bg-linear-to-t from-[#121C2C] via-transparent to-transparent" />

        {/* Glow */}

        <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#BEF264]/10 blur-[120px]" />
        </div>

        <div className="relative p-6 lg:p-10">
          {/* Top */}

          <div className="flex items-center justify-between">
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className="flex items-center gap-2 rounded-full bg-red-500 px-4 py-2"
            >
              <Radio size={16} />

              <span className="space text-sm font-semibold">LIVE • UCL</span>
            </motion.div>
          </div>

          {/* Teams */}

          <div className="mt-10 flex items-center justify-between">
            {/* Left */}

            <div className="flex flex-col items-center">
              <div className="hidden h-24 w-24 items-center justify-center rounded-full bg-white/10 text-5xl md:flex">
                ⚽
              </div>

              <h2 className="montserrat mt-4 hidden text-2xl font-bold md:block">
                Mancity
              </h2>
            </div>

            {/* Center */}

            <div className="text-center">
              <p className="space text-sm uppercase tracking-[0.35em] text-[#BEF264]">
                90+3'
              </p>

              <h1 className="montserrat mt-3 text-5xl font-black text-[#BEF264] md:text-6xl">
                3<span className="mx-4 text-white/40">:</span>2
              </h1>

              {/* Mobile Team Names */}

              <div className="mt-3 flex justify-center gap-4 text-lg font-semibold md:hidden montserrat">
                <span>Mancity</span>
                <span className="text-white/40">vs</span>
                <span>Real Madrid</span>
              </div>

              <div className="mt-3 flex items-center justify-center gap-2 text-white/70">
                <Clock3 size={16} />

                <span className="space">Stoppage Time</span>
              </div>
            </div>

            {/* Right */}

            <div className="flex flex-col items-center">
              <div className="hidden h-24 w-24 items-center justify-center rounded-full bg-white/10 text-5xl md:flex">
                👑
              </div>

              <h2 className="montserrat mt-4 hidden text-2xl font-bold md:block">
                Real Madrid
              </h2>
            </div>
          </div>

          {/* Stats */}

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                label: "Possession",
                value: "61%",
              },
              {
                label: "Shots on Target",
                value: "11",
              },
              {
                label: "Corners",
                value: "8",
              },
            ].map((item) => (
              <motion.div
                key={item.label}
                whileHover={{
                  y: -4,
                }}
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  p-5
                  backdrop-blur-md
                "
              >
                <p className="space text-sm text-white/45">{item.label}</p>

                <h3 className="montserrat mt-2 text-3xl font-bold text-[#BEF264]">
                  {item.value}
                </h3>
              </motion.div>
            ))}
          </div>

          {/* Progress */}

          <div className="mt-10">
            <div className="mb-3 flex justify-between">
              <span className="space text-sm text-white/50">
                Match Progress
              </span>

              <span className="space text-sm text-[#BEF264]">94'</span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: "94%",
                }}
                transition={{
                  duration: 1.2,
                }}
                className="h-full rounded-full bg-[#BEF264]"
              />
            </div>
          </div>

          {/* Bottom */}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2 text-white/70">
                <Users size={18} />

                <span className="space">82.6K Watching</span>
              </div>

              <div className="rounded-full bg-[#BEF264]/15 px-4 py-2">
                <span className="space text-sm font-medium text-[#BEF264]">
                  Champions League
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={() => setViewerOpen(true)}
              className="
                flex
                cursor-pointer
                items-center
                gap-3
                rounded-2xl
                bg-[#BEF264]
                px-7
                py-4
                font-bold
                text-black
                shadow-[0_0_35px_rgba(190,242,100,.35)]
              albert
                "
            >
              <Play size={18} fill="black" />
              Watch Live
            </motion.button>
          </div>
        </div>

        {/* Bottom Accent */}

        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width: "100%",
          }}
          transition={{
            duration: 1.5,
            delay: 0.3,
          }}
          className="absolute bottom-0 left-0 h-1 bg-[#BEF264]"
        />
      </motion.section>

      <LiveViewerModal open={viewerOpen} onClose={() => setViewerOpen(false)} />
    </>
  );
}
