"use client";

import ViewMomentModal from "@/components/modals/ViewMoment";
import { getMoments } from "@/lib/api";
import { motion } from "framer-motion";
import { Eye, Trophy } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { BsFire } from "react-icons/bs";

interface Moment {
  id: string;
  title: string;
  creator: string;
  hype: number;
  epicClaims: number;
  viewed: number;
  views: number;
  image: string;
  game?: string;
  description?: string;
  createdAt?: string;
  categories?: string[];
}

export default function MomentsLeaderboard() {
  const [moments, setMoments] = useState<Moment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedMoment, setSelectedMoment] = useState<Moment | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadMoments = async () => {
    try {
      setLoading(true);

      const data = await getMoments();
      setMoments(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load moments.");
    } finally {
      setLoading(false);
    }
  };

  const handleMomentUpdated = (updatedMoment: Moment) => {
    setMoments((prev) =>
      prev.map((m) =>
        m.id === updatedMoment.id
          ? {
              ...m,
              ...updatedMoment,
            }
          : m,
      ),
    );

    setSelectedMoment((prev) =>
      prev?.id === updatedMoment.id
        ? {
            ...prev,
            ...updatedMoment,
          }
        : prev,
    );
  };

  const handleView = async (moment: Moment) => {
    // Just open the modal
    setSelectedMoment(moment);
    setModalOpen(true);

    // Already counted
    if (moment.viewed) return;

    try {
      const res = await fetch("/api/moments", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: moment.id,
          action: "view",
        }),
      });

      const updatedMoment = await res.json();
      handleMomentUpdated(updatedMoment);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadMoments();
  }, []);

  const leaderboard = useMemo(() => {
    return [...moments].sort((a, b) => {
      const scoreA = a.views + a.hype + a.epicClaims;
      const scoreB = b.views + b.hype + b.epicClaims;

      return scoreB - scoreA;
    });
  }, [moments]);

  const featuredMoment = leaderboard[0];

  const openMoment = (moment: Moment) => {
    setSelectedMoment(moment);
    setModalOpen(true);
  };

  const closeMoment = () => {
    setModalOpen(false);
    setSelectedMoment(null);
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <p className="space text-white/60">Loading moments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="space text-xs uppercase tracking-[0.35em] text-[#BEF264]">
              Community Rankings
            </p>

            <h1 className="montserrat mt-2 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Moments Leaderboard
            </h1>

            <p className="albert text-sm text-white/60 sm:text-base">
              Ranked by community hype on every posted moment.
            </p>
          </div>
        </div>

        {/* Featured */}
        <motion.div
          whileHover={{ y: -4 }}
          className="overflow-hidden rounded-[30px] border border-[#BEF264]/20 bg-[#08131F]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_.8fr]">
            <div className="relative h-64 sm:h-80 lg:h-107.5">
              <img
                src={featuredMoment.image}
                alt={featuredMoment.title}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#08131F] via-black/20 to-transparent" />

              <div className="space absolute left-5 top-5 rounded-full bg-[#BEF264] px-4 py-2 font-bold text-black">
                🏆 #1 MOMENT
              </div>
            </div>

            <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
              <h2 className="montserrat text-2xl font-bold sm:text-3xl lg:text-4xl">
                {featuredMoment.title}
              </h2>

              <p className="albert mt-3 text-white/60">{featuredMoment.game}</p>

              <p className="space mt-2 font-semibold text-[#BEF264]">
                Posted by {featuredMoment.creator}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
                <Stat
                  icon={<BsFire className="fill-[#BEF264]" size={22} />}
                  value={featuredMoment.hype}
                  label="Hype"
                />

                <Stat
                  icon={<Trophy />}
                  value={featuredMoment.epicClaims}
                  label="Epic Claimed"
                />

                <Stat
                  icon={<Eye />}
                  value={featuredMoment.views}
                  label="Views"
                />
              </div>

              <button
                onClick={() => handleView(featuredMoment)}
                className="albert mt-6 w-full cursor-pointer rounded-2xl bg-[#BEF264] px-8 py-4 font-bold text-black transition hover:scale-[1.02] lg:mt-10 lg:w-fit"
              >
                View Moment
              </button>
            </div>
          </div>
        </motion.div>
        {/* Leaderboard */}
        <div className="space-y-5">
          {leaderboard.slice(1).map((moment, i) => (
            <motion.div
              key={moment.id}
              whileHover={{ x: 4 }}
              className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center sm:gap-5"
            >
              <div className="flex items-center justify-between sm:block sm:w-16">
                <span className="poppins text-2xl font-black text-[#BEF264] sm:text-4xl">
                  #{i + 2}
                </span>
              </div>

              <img
                src={moment.image}
                alt={moment.title}
                className="h-52 w-full rounded-2xl object-cover sm:h-28 sm:w-44"
              />

              <div className="flex-1">
                <h3 className="montserrat text-xl font-bold sm:text-2xl">
                  {moment.title}
                </h3>

                <p className="space mt-2 text-white/60">
                  Posted by{" "}
                  <span className="text-[#BEF264]">{moment.creator}</span>
                </p>

                <div className="mt-4 flex justify-between gap-4 sm:justify-start sm:gap-8">
                  <Metric
                    icon={<BsFire className="fill-[#BEF264]" />}
                    value={moment.hype}
                  />

                  <Metric icon={<Trophy />} value={moment.epicClaims} />

                  <Metric icon={<Eye />} value={moment.views} />
                </div>
              </div>

              <button
                onClick={() => handleView(moment)}
                className="space w-full cursor-pointer rounded-xl border border-[#BEF264]/30 px-6 py-3 transition hover:bg-[#BEF264]/10 sm:w-auto"
              >
                View
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <ViewMomentModal
        open={modalOpen}
        onClose={closeMoment}
        onUpdated={handleMomentUpdated}
        moment={selectedMoment}
      />
    </>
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
    <div className="rounded-2xl bg-white/5 p-4 text-center sm:p-5">
      <div className="mb-2 flex justify-center text-[#BEF264]">{icon}</div>

      <p className="poppins text-lg font-bold sm:text-2xl">{value}</p>

      <p className="space mt-1 text-xs text-white/50 sm:text-sm">{label}</p>
    </div>
  );
}

function Metric({
  icon,
  value,
}: {
  icon: React.ReactNode;
  value: string | number;
}) {
  return (
    <div className="space flex items-center gap-2 font-semibold">
      <span className="text-[#BEF264]">{icon}</span>
      {value}
    </div>
  );
}
