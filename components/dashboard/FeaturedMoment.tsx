"use client";

import { motion } from "framer-motion";
import { Eye, Flame, Play } from "lucide-react";

interface FeaturedMomentProps {
  moment: {
    id: number;
    title: string;
    description: string;
    image: string;
    username: string;
    avatar: string;
    game: string;
    categories: string[];
    createdAt: string;
    views: string | number;
    hype: string | number;
  };
}

export default function FeaturedMoment({ moment }: FeaturedMomentProps) {
  return (
    <motion.article
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -8 }}
      className="
        group
        relative
        h-full
        overflow-hidden
        rounded-[30px]
        border
        border-white/10
        bg-[#121C2C]
        shadow-2xl
      "
    >
      {/* IMAGE */}

      <div className="relative h-105 overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7 }}
          src={moment.image}
          alt={moment.title}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-t from-[#121C2C] via-black/30 to-black/20" />

        {/* Glow */}

        <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#BEF264]/10 blur-[100px]" />
        </div>

        {/* Views */}

        <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-4 py-2 backdrop-blur-md">
          <Eye size={18} />

          <span className="space text-sm">{moment.views}</span>
        </div>

        {/* Play */}

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="
            absolute
            left-1/2
            top-1/2
            flex
            h-24
            w-24
            -translate-x-1/2
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            bg-[#BEF264]
            shadow-[0_0_45px_rgba(190,242,100,.45)]
          "
        >
          <Play fill="black" size={38} className="translate-x-0.5" />
        </motion.button>

        {/* Badge */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute bottom-6 left-6 flex items-center gap-3"
        >
          <div className="rounded-full border border-white/10 bg-black/40 px-4 py-2 backdrop-blur-md">
            <span className="space text-xs uppercase tracking-[0.25em] text-[#BEF264]">
              FEATURED MOMENT
            </span>
          </div>
        </motion.div>
      </div>

      {/* CONTENT */}

      <div className="space-y-6 p-6 lg:p-8">
        <div className="space-y-3">
          <p className="montserrat text-xs font-bold uppercase tracking-[0.35em] text-[#BEF264]">
            Latest Highlight
          </p>

          <h2 className="anton text-4xl leading-none text-white lg:text-5xl">
            {moment.title[0].toUpperCase() + moment.title.slice(1)}
          </h2>

          <p className="space max-w-xl text-base leading-7 text-white/70 lg:text-lg">
            {moment.description}
          </p>
        </div>

        {/* Author */}

        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/3 px-5 py-4">
          <div className="flex items-center gap-4">
            <img
              src={moment.avatar}
              alt={moment.username}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-[#BEF264]/40"
            />

            <div>
              <p className="space text-sm text-white/50">Posted by</p>

              <p className="poppins font-semibold text-white">
                {moment.username.toLowerCase() !== "you"
                  ? `@${moment.username}`
                  : moment.username}
              </p>
            </div>
          </div>

          <span className="space rounded-full border border-white/10 px-4 py-2 text-sm text-white/60">
            Today
          </span>
        </div>

        {/* Stats */}

        <div className="grid grid-cols-2 gap-4">
          {[
            {
              label: "Views",
              value: moment.views,
            },
            {
              label: "Hype",
              value: moment.hype,
            },
          ].map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/10 bg-white/3 p-5"
            >
              <p className="space text-sm text-white/45">{item.label}</p>

              <h3 className="montserrat mt-2 text-2xl font-bold text-[#BEF264]">
                {item.value}
              </h3>
            </motion.div>
          ))}
        </div>

        <div className="h-px bg-white/10" />

        {/* Footer */}

        <div
          className={`grid ${moment.categories.length > 2 ? "grid-cols-3" : "grid-cols-2"} w-full overflow-hidden items-center gap-3`}
        >
          {moment.categories.map((category) => (
            <div
              className="flex justify-center rounded-full bg-[#BEF264]/15 px-4 py-2 items-center"
              key={category}
            >
              <span className="space text-sm font-medium text-[#BEF264]">
                #{category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
