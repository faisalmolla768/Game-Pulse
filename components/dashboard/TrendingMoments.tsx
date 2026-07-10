"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Flame, TrendingUp } from "lucide-react";
import Link from "next/link";
import { IoTrendingUpOutline } from "react-icons/io5";

const games = [
  {
    rank: 1,
    title: "Lakers vs Warriors",
    viewers: "54.2K",
    trend: "+18%",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop",
  },
  {
    rank: 2,
    title: "Chelsea vs Arsenal",
    viewers: "41.6K",
    trend: "+12%",
    image:
      "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    rank: 3,
    title: "Ferrari GP",
    viewers: "29.4K",
    trend: "+9%",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function TrendingGames() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.25,
      }}
      className="
        rounded-[28px]
        border
        border-white/10
        bg-[#121C2C]
        p-6
        w-full
      "
    >
      {/* Header */}

      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="montserrat text-xs uppercase tracking-[0.35em] text-[#BEF264]">
            Discover
          </p>

          <h2 className="anton mt-2 text-4xl text-white">TRENDING</h2>
        </div>

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-[#BEF264]/10
            text-[#BEF264]
          "
        >
          <IoTrendingUpOutline size={22} />
        </motion.div>
      </div>

      <div className="space-y-4">
        {games.map((game, index) => (
          <motion.article
            key={game.title}
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: index * 0.12,
            }}
            whileHover={{
              scale: 1.02,
              y: -4,
            }}
            className="
              group
              relative
              overflow-hidden
              rounded-2xl
              border
              border-white/10
              bg-white/3
              transition-all
              duration-300
              hover:border-[#BEF264]/40
              hover:shadow-[0_0_30px_rgba(190,242,100,0.12)]
            "
          >
            {/* Glow */}

            <div className="absolute inset-0 bg-linear-to-r from-[#BEF264]/5 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

            <div className="relative flex items-center gap-4 p-4">
              {/* Rank */}

              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  bg-[#BEF264]/15
                  text-lg
                  font-black
                  text-[#BEF264]
                  montserrat
                "
              >
                #{game.rank}
              </div>

              {/* Image */}

              <img
                src={game.image}
                alt={game.title}
                className="
                  h-16
                  w-16
                  rounded-xl
                  object-cover
                  transition
                  duration-500
                  group-hover:scale-105
                "
              />

              {/* Details */}

              <div className="min-w-0 flex-1">
                <h3 className="truncate poppins text-lg font-semibold text-white transition-colors group-hover:text-[#BEF264]">
                  {game.title}
                </h3>

                <div className="mt-2 flex items-center gap-5">
                  <div className="flex items-center gap-2 text-white/55">
                    <Flame size={16} />

                    <span className="space text-sm">{game.viewers}</span>
                  </div>

                  <div className="flex items-center gap-2 text-emerald-400">
                    <TrendingUp size={16} />

                    <span className="space text-sm font-medium">
                      {game.trend}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Accent */}

            <motion.div
              initial={{
                width: 0,
              }}
              whileInView={{
                width: "100%",
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              className="h-0.5 bg-[#BEF264]"
            />
          </motion.article>
        ))}
      </div>

      {/* Footer */}

      <Link href="/leaderboard">
        <motion.button
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.97,
          }}
          className="
          mt-8
          flex
          w-full
          items-center
          justify-center
          rounded-2xl
          border
          border-[#BEF264]/25
          bg-[#BEF264]/10
          py-4
          font-semibold
          text-[#BEF264]
          transition
          hover:bg-[#BEF264]/15
          albert
          cursor-pointer
        "
        >
          View Trending Moments Leaderboard
        </motion.button>
      </Link>
    </motion.section>
  );
}
