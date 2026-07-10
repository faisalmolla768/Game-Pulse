"use client";

import { createMoment } from "@/lib/api";
import { AnimatePresence, motion } from "framer-motion";
import { Hash, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onClose: () => void;

  videoSrc: string;
  initialTime: number;
}

export default function CreateMomentSheet({
  open,
  onClose,
  videoSrc,
  initialTime,
}: Props) {
  const categories = [
    "Goal",
    "Assist",
    "Skill",
    "Save",
    "Penalty",
    "Yellow Card",
    "Red Card",
    "Celebration",
    "Crowd",
    "Funny",
  ];
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(initialTime);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const [categoryOpen, setCategoryOpen] = useState(false);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((c) => c !== category);
      }

      if (prev.length >= 4) {
        return prev;
      }

      return [...prev, category];
    });

    console.log(selectedCategories);
  };

  const handlePost = async () => {
  const moment = {
    id: crypto.randomUUID(),
    title,
    description: desc,
    thumbnail:
      "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=800&q=80",
    videoSrc,
    timestamp: currentTime,
    categories: selectedCategories,
    createdAt: new Date().toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }),
    hype: 0,
    epicClaims: 0,
    views: 0,
  };

  try {
    await createMoment(moment);

    toast.success("Moment posted successfully! 🎉", {
      description: `"${title}" is now live.`,
    });

    onClose();
  } catch (err) {
    toast.error("Failed to post moment.", {
      description: "Please try again.",
    });
  }
};

  useEffect(() => {
    if (!open) return;

    const video = videoRef.current;

    if (!video) return;

    const seekVideo = () => {
      video.currentTime = initialTime;
      video.pause();
      setCurrentTime(initialTime);
    };

    if (video.readyState >= 1) {
      seekVideo();
    } else {
      video.addEventListener("loadedmetadata", seekVideo, {
        once: true,
      });
    }
  }, [open, initialTime]);

  return (
    <div>
      <canvas ref={canvasRef} className="hidden" />
      {open && (
        <>
          {/* Overlay */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-120 bg-black/60 backdrop-blur-sm"
          />

          {/* Sheet */}

          <motion.div
            className="
   fixed
bottom-0
left-0
right-0
z-130
mx-auto

h-full
sm:h-[94vh]
lg:h-[88vh]

max-w-5xl

sm:rounded-t-[30px]
lg:rounded-t-[36px]
inset-x-0
top-2

lg:top-auto

rounded-t-[28px]

border
border-white/10
bg-[#08131F]
flex
flex-col
overflow-hidden
    
  "
          >
            {/* Header */}

            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">
              <div>
                <h2 className="montserrat text-2xl font-bold">Create Moment</h2>

                <p className="space mt-1 text-white/50">
                  Capture this moment before it's gone.
                </p>
              </div>

              <button
                onClick={onClose}
                className="rounded-full bg-white/5 p-3 hover:bg-white/10"
              >
                <X />
              </button>
            </div>

            {/* Body */}

            <div className="grid flex-1 overflow-y-auto lg:grid-cols-[1.2fr_.8fr]">
              {/* Preview */}

              <div className="border-b border-white/10 p-4 sm:p-6 lg:border-r lg:border-b-0 lg:p-8">
                <div
                  className="
                     relative
    aspect-video
    max-h-48
    lg:max-h-none
    overflow-hidden
    rounded-3xl
    border
    border-white/10
                  "
                >
                  <video
                    ref={videoRef}
                    src={videoSrc}
                    className="h-full w-full object-cover"
                    playsInline
                    muted
                    controls={false}
                    onLoadedMetadata={(e) => {
                      setDuration(e.currentTarget.duration);
                    }}
                    onTimeUpdate={(e) => {
                      setCurrentTime(e.currentTarget.currentTime);
                    }}
                  />

                  <div className="absolute inset-0 bg-black/20" />

                  <div className="absolute bottom-6 left-6 rounded-full bg-[#BEF264] px-3 py-0.5 font-bold text-black space text-sm">
                    LIVE FRAME
                  </div>
                </div>

                {/* Timeline */}

                <div className="mt-4 lg:mt-8">
                  <div className="mb-3 flex justify-between text-sm text-white/50 albert">
                    <span>Capture Frame</span>

                    <span>{formatTime(currentTime)}</span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={duration}
                    step={0.01}
                    value={currentTime}
                    onChange={(e) => {
                      const time = Number(e.target.value);

                      setCurrentTime(time);

                      if (videoRef.current) {
                        videoRef.current.currentTime = time;
                      }
                    }}
                    className="w-full accent-[#BEF264]"
                  />
                </div>
              </div>

              {/* Right */}

              <div className="flex flex-col p-4 sm:p-6 lg:p-8">
                <div className="space-y-5">
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Moment title"
                    className="
      w-full
      rounded-2xl
      border
      border-white/10
      bg-white/5
      px-5
      py-4
      outline-none
      transition
      focus:border-[#BEF264]
      poppins
      font-semibold
      text-xl
    "
                  />

                  <textarea
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="What just happened?"
                    className="
      h-40
      resize-none
      rounded-2xl
      border
      border-white/10
      bg-white/5
      p-5
      outline-none
      transition
      focus:border-[#BEF264]
      space
      w-full
    "
                  />
                </div>

                {/* Tools */}

                <div className="mt-8">
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setCategoryOpen(true)}
                    className="
      flex
      w-full
      items-center
      justify-between
      rounded-2xl
      border
      border-white/10
      bg-white/5
      p-4
      transition
      hover:border-[#BEF264]/40
                    cursor-pointer
      "
                  >
                    <div className="flex flex-wrap gap-2 w-full">
                      {selectedCategories.length === 0 ? (
                        <div className="flex items-center space justify-between w-full">
                          <span>Choose Categories </span>
                          <FaPlus />
                        </div>
                      ) : (
                        selectedCategories.map((tag, i) => (
                          <span
                            key={`${tag}-${i}`}
                            className="rounded-full bg-[#BEF264]/15 px-3 py-1 text-xs text-[#BEF264] space"
                          >
                            {tag}
                          </span>
                        ))
                      )}
                    </div>
                  </motion.button>
                </div>

                <div className="mt-auto pt-8">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handlePost}
                    className="
      flex
      w-full
      items-center
      justify-center
      gap-3
      rounded-2xl
      bg-[#BEF264]
      py-5
      text-lg
      font-semibold
      text-black
      shadow-[0_0_35px_rgba(190,242,100,.35)]
    montserrat
    cursor-pointer
      "
                  >
                    <Send size={20} />
                    Post Moment
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {categoryOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCategoryOpen(false)}
            className="fixed inset-0 z-150 bg-black/40"
          />

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: 20,
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 25,
            }}
            className="
          fixed
          left-1/2
          top-1/2
          z-151
          w-[90vw]
          max-w-md
          -translate-x-1/2
          -translate-y-1/2
          rounded-3xl
          border
          border-white/10
          bg-[#08131F]
          p-6
        "
          >
            <h3 className="montserrat mb-6 text-xl font-bold">
              Select Category
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => toggleCategory(category)}
                  className={`
                rounded-xl
                border
                p-3
                transition
                albert
                cursor-pointer
                ${
                  selectedCategories.includes(category)
                    ? "border-[#BEF264] bg-[#BEF264]/10 text-[#BEF264]"
                    : "border-white/10 bg-white/5 hover:border-[#BEF264]/40"
                }
              `}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}
