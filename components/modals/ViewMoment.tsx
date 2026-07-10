"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Eye, Play, Trophy, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BsFire } from "react-icons/bs";

interface Props {
  open: boolean;
  onClose: () => void;
  onUpdated: (moment: any) => void;

  moment: {
    id: string;
    title: string;
    description?: string;
    image: string;
    creator: string;
    game?: string;
    createdAt?: string;
    views: number;
    hype: number;
    hyped?: boolean;

    epicClaims: number;
    epicClaimed?: boolean;
    categories?: string[];
  } | null;
}

export default function ViewMomentModal({
  open,
  onClose,
  onUpdated,
  moment,
}: Props) {
  const [hyped, setHyped] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const [hype, setHype] = useState(0);
  const [claims, setClaims] = useState(0);

  useEffect(() => {
    if (!moment) return;

    setHyped(moment.hyped ?? false);
    setClaimed(moment.epicClaimed ?? false);

    setHype(moment.hype);
    setClaims(moment.epicClaims);
  }, [moment?.id]);

  const handleHype = async () => {
    if (!moment) return;

    const nextHyped = !hyped;
    const nextHype = nextHyped ? hype + 1 : hype - 1;

    setHyped(nextHyped);
    setHype(nextHype);

    const res = await fetch("/api/moments", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: moment.id,
        action: "hype",
        add: nextHyped,
      }),
    });

    const updatedMoment = await res.json();

    onUpdated(updatedMoment);
  };

  const handleClaim = async () => {
    if (!moment) return;

    const nextClaimed = !claimed;
    const nextClaims = nextClaimed ? claims + 1 : claims - 1;

    setClaimed(nextClaimed);
    setClaims(nextClaims);

    try {
      const res = await fetch("/api/moments", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: moment.id,
          action: "epicClaim",
          add: nextClaimed,
        }),
      });

      const updatedMoment = await res.json();

      onUpdated(updatedMoment);
    } catch (err) {
      console.error(err);

      setClaimed(!nextClaimed);
      setClaims(claims);
    }
  };

  if (!moment) return null;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-150 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 30,
            }}
            transition={{
              duration: 0.25,
            }}
            className="
              fixed
              left-1/2
              top-1/2
              z-151
              w-[94vw]
              max-w-5xl
              -translate-x-1/2
              -translate-y-1/2
              overflow-hidden
              rounded-[32px]
              border
              border-white/10
              bg-[#08131F]
              shadow-[0_30px_80px_rgba(0,0,0,.6)]
            "
          >
            {/* Header */}

            <div className="flex items-center justify-between border-b border-white/10 px-8 py-6">
              <div>
                <p className="space text-xs uppercase tracking-[0.35em] text-[#BEF264]">
                  Featured Moment
                </p>

                <h2 className="montserrat mt-2 text-3xl font-bold">
                  {moment.title}
                </h2>
              </div>

              <button
                onClick={onClose}
                className="rounded-full bg-white/5 p-3 transition hover:bg-white/10"
              >
                <X />
              </button>
            </div>

            {/* Body */}

            <div className="grid lg:grid-cols-[1.15fr_.85fr]">
              {/* Left */}

              <div className="border-r border-white/10 p-8">
                <div className="relative aspect-video overflow-hidden rounded-3xl">
                  <img
                    src={moment.image}
                    alt={moment.title}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-black/30" />

                  <button
                    className="
                      absolute
                      left-1/2
                      top-1/2
                      flex
                      h-20
                      w-20
                      -translate-x-1/2
                      -translate-y-1/2
                      items-center
                      justify-center
                      rounded-full
                      bg-[#BEF264]
                      shadow-[0_0_40px_rgba(190,242,100,.35)]
                    "
                  >
                    <Play fill="black" size={34} className="translate-x-0.5" />
                  </button>
                </div>

                {moment.description && (
                  <div className="mt-8">
                    <h3 className="montserrat mb-3 text-xl font-bold">
                      Description
                    </h3>

                    <p className="space leading-7 text-white/65">
                      {moment.description}
                    </p>
                  </div>
                )}
              </div>

              {/* Right */}

              <div className="flex flex-col p-8">
                <div>
                  <p className="albert text-lg text-white/40">Shared by</p>

                  <h3 className="montserrat mt-1 text-2xl font-bold">
                    {moment.creator}
                  </h3>

                  <p className="text-white/60 space text-sm">{moment.game}</p>

                  {moment.createdAt && (
                    <p className="mt-2 text-sm text-[#BEF264]">
                      {moment.createdAt}
                    </p>
                  )}
                </div>
                {/* Stats */}
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <Stat icon={<BsFire />} label="Hype" value={hype} />

                  <Stat icon={<Trophy />} label="Claims" value={claims} />

                  <Stat icon={<Eye />} label="Views" value={moment.views} />
                </div>{" "}
                {/* Actions */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button
                    onClick={handleHype}
                    className={`cursor-pointer rounded-2xl py-3 font-medium transition poppins ${
                      hyped
                        ? "bg-[#BEF264] text-black"
                        : "border border-[#BEF264]/30 bg-white/5 text-[#BEF264] hover:bg-[#BEF264]/10"
                    }`}
                  >
                    {hyped ? "🔥 Hyped" : "🔥 Hype"}
                  </button>

                  <button
                    onClick={handleClaim}
                    className={`cursor-pointer rounded-2xl py-3 font-medium transition poppins ${
                      claimed
                        ? "bg-yellow-400 text-black"
                        : "border border-yellow-400/30 bg-white/5 text-yellow-400 hover:bg-yellow-400/10"
                    }`}
                  >
                    {claimed ? "🏆 Epic Claimed" : "🏆 Claim Epic"}
                  </button>
                </div>
                {/* Categories */}
                {moment.categories && moment.categories.length > 0 && (
                  <div className="mt-8">
                    <p className="mb-3 text-sm text-white/40 albert">
                      Categories
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {moment.categories.map((tag, index) => (
                        <span
                          key={`${tag}-${index}`}
                          className="
                            rounded-full
                            bg-[#BEF264]/10
                            px-2
                            py-1
                            text-xs
                            text-[#BEF264]
                            space
                          "
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-auto pt-10">
                  <button
                    onClick={onClose}
                    className="
                      w-full
                      cursor-pointer
                      rounded-2xl
                      bg-[#BEF264]
                      py-4
                      font-semibold
                      text-black
                      transition
                      hover:scale-[1.02]
                      space
                      tracking-wide
                    "
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string | number;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
      <div className="mb-3 flex justify-center text-[#BEF264]">{icon}</div>

      <p className="montserrat text-2xl font-bold">{value}</p>

      <p className="mt-2 text-sm text-white/45 space">{label}</p>
    </div>
  );
}
