"use client";

import { useEffect, useState } from "react";

import PostCard from "./PostCard";
import { deleteMoment, getMyMoments } from "@/lib/api";

export default function MyPosts() {
  const [moments, setMoments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMoments = async () => {
      try {
        const data = await getMyMoments();
        setMoments(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load moments.");
      } finally {
        setLoading(false);
      }
    };

    loadMoments();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteMoment(id);

      setMoments((prev) => prev.filter((post) => post.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete moment.");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="space text-xs uppercase tracking-[0.3em] text-[#BEF264]">
          Your Moments
        </p>

        <h1 className="montserrat mt-2 text-4xl font-bold">My Posts</h1>

        <p className="mt-2 text-white/60 albert">
          All the moments you've captured and shared with the community.
        </p>
      </div>

      {moments.length === 0 ? (
        <div className="flex h-72 items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/5">
          <div className="text-center">
            <h3 className="montserrat text-2xl font-bold">No moments yet</h3>

            <p className="mt-2 text-white/50 albert">
              Capture your first epic moment to see it here.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {moments.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onDelete={() => handleDelete(post.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
