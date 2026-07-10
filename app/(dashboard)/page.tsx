"use client";

import { useEffect, useState } from "react";

import FeaturedMoment from "@/components/dashboard/FeaturedMoment";
import LiveMatchCard from "@/components/dashboard/LiveMatchCard";
import TrendingGames from "@/components/dashboard/TrendingMoments";
import MyPosts from "@/components/dashboard/MyPosts";

import { getMoments, getMyMoments } from "@/lib/api";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"latest" | "myposts">("latest");

  const [moments, setMoments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fallbackMoment = {
    id: "featured-demo",
    title: "90' Bicycle Kick Winner",
    description:
      "An unbelievable overhead kick in stoppage time that secured victory and sent the crowd into absolute chaos.",
    thumbnail:
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1400&auto=format&fit=crop",
    game: "Manchester City vs Real Madrid",
    username: "GoalHub",
    avatar: "https://i.pravatar.cc/150?img=12",
    createdAt: "Today",
    views: "12.4K",
    hype: "980",
    categories: ["Game Winner", "Football"],
  };

  useEffect(() => {
    const loadMoments = async () => {
      try {
        const data = await getMoments();

        // newest first
        const sorted = [...data].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );

        setMoments(sorted);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadMoments();
  }, []);

  const featuredMoment = moments[moments.length - 1];
  return (
    <div className="mx-auto h-full w-full max-w-[1800px] p-4 md:p-6 xl:p-8">
      {/* Filter */}
      <div className="mb-6 flex w-fit rounded-2xl border border-white/10 bg-white/5 p-1 space">
        <button
          onClick={() => setActiveTab("latest")}
          className={`
            rounded-xl
            px-6
            py-2.5
            font-semibold
            transition-all
            cursor-pointer
            ${
              activeTab === "latest"
                ? "bg-[#BEF264] text-black shadow-[0_0_25px_rgba(190,242,100,.25)]"
                : "text-white/70 hover:text-white"
            }
          `}
        >
          Latest
        </button>

        <button
          onClick={() => setActiveTab("myposts")}
          className={`
            rounded-xl
            px-6
            py-2.5
            font-semibold
            transition-all
            cursor-pointer
            ${
              activeTab === "myposts"
                ? "bg-[#BEF264] text-black shadow-[0_0_25px_rgba(190,242,100,.25)]"
                : "text-white/70 hover:text-white"
            }
          `}
        >
          My Posts
        </button>
      </div>

      {activeTab === "latest" ? (
        <div className="grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
          <div className="min-w-0">
            {loading ? (
              <div className="h-187.5 animate-pulse rounded-3xl bg-white/5" />
            ) : (
              <FeaturedMoment
                moment={
                  featuredMoment
                    ? {
                        ...featuredMoment,
                        avatar:
                          featuredMoment.avatar ??
                          "https://i.pravatar.cc/150?img=12",
                        username:
                          featuredMoment.username ??
                          featuredMoment.creator ??
                          "You",
                      }
                    : fallbackMoment
                }
              />
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-6">
            <LiveMatchCard />

            <div className="flex w-full gap-6">
              <TrendingGames />
            </div>
          </div>
        </div>
      ) : (
        <MyPosts />
      )}
    </div>
  );
}
