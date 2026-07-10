"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Play,
  Trash2,
  Trophy,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BsFire } from "react-icons/bs";
import { toast } from "sonner";

interface Props {
  post: {
    id: number;
    title: string;
    game: string;
    image: string;
    hype: string;
    epicClaims: number;
    views: string;
    createdAt: string;
  };

  onDelete: () => void;
}

export default function PostCard({ post, onDelete }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-[#08131F]
      "
    >
      {/* Thumbnail */}

      <div className="group relative aspect-video overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-linear-to-t from-[#08131F] via-black/20 to-transparent" />

        {/* Play */}

        <button
          className="
            absolute
            left-1/2
            top-1/2
            flex
            h-14
            w-14
            -translate-x-1/2
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            bg-[#BEF264]
            text-black
            shadow-[0_0_30px_rgba(190,242,100,.4)]
          "
        >
          <Play fill="black" size={22} />
        </button>

        {/* Menu */}

        <div ref={menuRef} className="absolute right-4 top-4">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="
              rounded-full
              bg-black/50
              p-2
              backdrop-blur
              transition
              hover:bg-black/70
              cursor-pointer
            "
          >
            <MoreHorizontal size={18} />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -8,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -8,
                  scale: 0.95,
                }}
                transition={{
                  duration: 0.18,
                }}
                className="
                  absolute
                  right-0
                  mt-2
                  w-44
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/10
                  bg-[#08131F]
                  shadow-2xl
                "
              >
                <button
                  onClick={() => {
                    onDelete();
                    setMenuOpen(false);

                    toast.success("Moment deleted successfully.", {
                      description: `"${post.title}" has been removed.`,
                    });
                  }}
                  className="
    flex
    w-full
    items-center
    justify-center
    gap-3
    py-3
    text-red-400
    transition
    hover:bg-red-500/10
    cursor-pointer
    space
  "
                >
                  <Trash2 size={17} />
                  Delete Moment
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Content */}

      <div className="space-y-5 p-5">
        <div>
          <h3 className="montserrat text-xl font-bold">{post.title}</h3>

          <p className="mt-2 text-sm text-white/55 albert">{post.game}</p>

          <p className="space mt-1 text-xs uppercase tracking-wider text-[#BEF264]">
            {post.createdAt}
          </p>
        </div>

        {/* Stats */}

        <div className="grid grid-cols-3 gap-3">
          <Stat
            icon={<BsFire className="fill-[#BEF264]" size={18} />}
            label="Hype"
            value={post.hype}
          />

          <Stat
            icon={<Trophy size={18} />}
            label="Epic Claimed"
            value={post.epicClaims}
          />

          <Stat icon={<Eye size={18} />} label="Views" value={post.views} />
        </div>
      </div>
    </motion.div>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-2xl bg-white/5 p-4 text-center">
      <div className="mb-2 flex justify-center text-[#BEF264]">{icon}</div>

      <p className="poppins font-bold">{value}</p>

      <p className="space mt-1 text-xs text-white/50">{label}</p>
    </div>
  );
}
