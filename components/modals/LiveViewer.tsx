"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Maximize,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import CreateMomentSheet from "./CreateMomentSheet";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function LiveViewerModal({ open, onClose }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const hideTimeout = useRef<NodeJS.Timeout>(null);

  const [playing, setPlaying] = useState(false);

  const [muted, setMuted] = useState(false);

  const [showControls, setShowControls] = useState(true);

  const [duration, setDuration] = useState(0);

  const [currentTime, setCurrentTime] = useState(0);
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const [sheetOpen, setSheetOpen] = useState(false);

  const VIDEO_SRC = "/match.webm";

  const [momentData, setMomentData] = useState({
    videoSrc: VIDEO_SRC,
    timestamp: 0,
  });

  const formatTime = (seconds: number) => {
    if (!seconds || Number.isNaN(seconds)) return "00:00";

    const mins = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const showUI = useCallback(() => {
    setShowControls(true);

    if (hideTimeout.current) {
      clearTimeout(hideTimeout.current);
    }

    hideTimeout.current = setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) {
        setShowControls(false);
      }
    }, 2500);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }

    showUI();
  };

  const toggleMute = () => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;

    setMuted(video.muted);

    showUI();
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }

    showUI();
  };

  const seek = (time: number) => {
    const video = videoRef.current;

    if (!video) return;

    video.currentTime = time;
    setCurrentTime(time);
  };

  const seekForward = () => {
    const video = videoRef.current;

    if (!video) return;

    video.currentTime = Math.min(video.duration, video.currentTime + 5);
  };

  const seekBackward = () => {
    const video = videoRef.current;

    if (!video) return;

    video.currentTime = Math.max(0, video.currentTime - 5);
  };

  const [comment, setComment] = useState("");

  const [comments, setComments] = useState([
    {
      user: "Alex",
      msg: "GOOOAAALLL 🔥",
    },
    {
      user: "Sarah",
      msg: "What a pass!",
    },
    {
      user: "Emma",
      msg: "Real needs to wake up.",
    },
    {
      user: "Noah",
      msg: "This atmosphere is insane!",
    },
    {
      user: "Mason",
      msg: "What a save 👏",
    },
    {
      user: "Olivia",
      msg: "Best match this season!",
    },
  ]);

  useEffect(() => {
    if (!open) return;

    showUI();

    const container = containerRef.current;

    if (!container) return;

    const handleMouseMove = () => {
      showUI();
    };

    container.addEventListener("mousemove", handleMouseMove);

    container.addEventListener("touchstart", handleMouseMove);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);

      container.removeEventListener("touchstart", handleMouseMove);
    };
  }, [open, showUI]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const el = document.activeElement;

      if (
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        (el instanceof HTMLElement && el.isContentEditable)
      ) {
        return;
      }

      switch (e.code) {
        case "Space":
          e.preventDefault();
          togglePlay();
          break;

        case "ArrowRight":
          seekForward();
          break;

        case "ArrowLeft":
          seekBackward();
          break;

        case "KeyM":
          toggleMute();
          break;

        case "KeyF":
          toggleFullscreen();
          break;
      }

      showUI();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, showUI]);

  useEffect(() => {
    if (!open) return;

    const video = videoRef.current;

    if (!video) return;

    video
      .play()
      .then(() => {
        setPlaying(true);
      })
      .catch(() => {});

    return () => {
      video.pause();
      video.currentTime = 0;
    };
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-90 bg-black/80 backdrop-blur-md"
            />

            {/* Modal */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 25,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 25,
              }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 24,
              }}
              className="

                fixed
inset-0
z-100
flex
bg-[#08131F]

md:left-1/2
md:top-1/2
md:h-[95vh]
md:w-[95vw]
md:-translate-x-1/2
md:-translate-y-1/2
md:rounded-[32px]
md:border
md:border-white/10
md:shadow-[0_20px_80px_rgba(0,0,0,.65)]
              "
            >
              {/* Video Section */}
              <div
                ref={containerRef}
                onMouseMove={showUI}
                onDoubleClick={toggleFullscreen}
                className="relative
flex-1
overflow-hidden
bg-black

min-h-[45vh]

lg:min-h-0
rounded-2xl"
              >
                <video
                  ref={videoRef}
                  src={VIDEO_SRC}
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                  onLoadedMetadata={(e) => {
                    setDuration(e.currentTarget.duration);
                  }}
                  onTimeUpdate={(e) => {
                    setCurrentTime(e.currentTarget.currentTime);
                  }}
                  onPlay={() => {
                    setPlaying(true);
                    showUI();
                  }}
                  onPause={() => {
                    setPlaying(false);
                    setShowControls(true);
                  }}
                />

                {/* Dark Top Gradient */}

                <div className="pointer-events-none absolute inset-x-0 top-0 h-60 bg-linear-to-b from-black via-black/70 to-transparent" />

                {/* Bottom Gradient */}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-black via-black/70 to-transparent" />
                {/* Header */}

                <AnimatePresence>
                  {showControls && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.25 }}
                      className="absolute left-0 right-0 top-0 flex items-center justify-between p-4
sm:p-6
lg:p-7"
                    >
                      <div>
                        <p className="space text-xs uppercase tracking-[0.35em] text-[#BEF264]">
                          LIVE MATCH
                        </p>

                        <h2
                          className="montserrat mt-2 text-xl
sm:text-2xl
lg:text-3xl font-bold text-white"
                        >
                          Manchester City
                          <span className="mx-3 text-white/40">vs</span>
                          Real Madrid
                        </h2>

                        <p className="mt-2 text-sm text-white/60 space">
                          UEFA Champions League • Live
                        </p>
                      </div>

                      <motion.button
                        whileHover={{
                          scale: 1.08,
                          rotate: 90,
                        }}
                        whileTap={{
                          scale: 0.95,
                        }}
                        onClick={onClose}
                        className="
                          rounded-full
                          bg-black/50
                          p-3
                          backdrop-blur-xl
                          transition
                          hover:bg-black/70
                        "
                      >
                        <X />
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Center Play / Pause */}

                <AnimatePresence>
                  {showControls && (
                    <motion.button
                      initial={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      whileHover={{
                        scale: 1.08,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      onClick={togglePlay}
                      className="
                        absolute
                        left-1/2
                        top-1/2
                        flex
                        h-16
w-16

sm:h-20
sm:w-20

lg:h-24
lg:w-24
                        -translate-x-1/2
                        -translate-y-1/2
                        items-center
                        justify-center
                        rounded-full
                        bg-[#BEF264]
                        text-black
                        shadow-[0_0_60px_rgba(190,242,100,.45)]
                      cursor-pointer
                        "
                    >
                      {playing ? (
                        <Pause size={42} />
                      ) : (
                        <Play fill="black" size={42} />
                      )}
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Click Video to Pause */}

                {playing && (
                  <button onClick={togglePlay} className="absolute inset-0" />
                )}

                {/* Controls */}

                <AnimatePresence>
                  {showControls && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 25,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: 25,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                      className="absolute bottom-0 left-0 right-0 p-4

sm:p-5

lg:p-6"
                    >
                      {" "}
                      {/* Progress */}
                      <div
                        className="mb-6 relative
h-2

sm:h-1.5"
                      >
                        <div
                          onClick={(e) => {
                            const rect =
                              e.currentTarget.getBoundingClientRect();
                            const percent =
                              (e.clientX - rect.left) / rect.width;
                            seek(percent * duration);
                          }}
                          className="relative h-1.5 w-full cursor-pointer rounded-full bg-white/20"
                        >
                          {/* Filled progress */}

                          <motion.div
                            animate={{
                              width: `${progress}%`,
                            }}
                            transition={{
                              duration: 0.08,
                              ease: "linear",
                            }}
                            className="absolute left-0 top-0 h-full rounded-full bg-[#BEF264]"
                          />

                          {/* Circle */}

                          <motion.div
                            animate={{
                              left: `${progress}%`,
                            }}
                            transition={{
                              duration: 0.08,
                              ease: "linear",
                            }}
                            className="
        h-5
w-5

sm:h-4
sm:w-4
                            absolute
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        bg-[#BEF264]
        shadow-[0_0_12px_rgba(190,242,100,.8)]
      "
                          />
                        </div>
                      </div>
                      {/* Bottom Row */}
                      <div
                        className="flex items-center flex-col
gap-4

md:flex-row
md:items-center
md:justify-between "
                      >
                        {/* Left Controls */}

                        <div className="flex items-center gap-3">
                          <motion.button
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={togglePlay}
                            className="rounded-full bg-black/50 p-3 backdrop-blur-xl"
                          >
                            {playing ? (
                              <Pause size={20} />
                            ) : (
                              <Play fill="white" size={20} />
                            )}
                          </motion.button>

                          <motion.button
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={toggleMute}
                            className="rounded-full bg-black/50 p-3 backdrop-blur-xl"
                          >
                            {muted ? (
                              <VolumeX size={20} />
                            ) : (
                              <Volume2 size={20} />
                            )}
                          </motion.button>

                          <div className="space text-sm text-white/75">
                            {formatTime(currentTime)}
                            <span className="mx-2 text-white/40">/</span>
                            {formatTime(duration)}
                          </div>
                        </div>

                        {/* Right Controls */}

                        <div className="flex items-center gap-3">
                          <motion.button
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={toggleFullscreen}
                            className="rounded-full bg-black/50 p-3 backdrop-blur-xl cursor-pointer"
                          >
                            <Maximize size={20} />
                          </motion.button>

                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                              const video = videoRef.current;

                              if (!video) return;

                              // Pause the video first
                              video.pause();
                              setPlaying(false);
                              setShowControls(true);

                              // Save the current frame
                              setMomentData({
                                videoSrc: VIDEO_SRC,
                                timestamp: video.currentTime,
                              });

                              // Open sheet
                              setSheetOpen(true);
                            }}
                            className="
                              flex
                              items-center
                              gap-3
                              rounded-2xl
                              bg-[#BEF264]
                              w-full

md:w-auto

justify-center

px-5

py-3
                              font-bold
                              text-black
                              shadow-[0_0_35px_rgba(190,242,100,.35)]
                            albert cursor-pointer"
                          >
                            <Camera size={20} />
                            Create Moment
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Chat Sidebar */}
              <aside
                className="
                  hidden
                  w-85
                  xl:w-95
                  flex-col
                  border-l
                  border-white/10
                  bg-[#0F172A]
                  lg:flex
                "
              >
                {/* Header */}

                <div className="border-b border-white/10 p-6">
                  <h3 className="montserrat text-xl font-bold">Live Chat</h3>

                  <p className="mt-1 text-sm text-white/50 space">
                    82.6K fans watching now
                  </p>
                </div>

                {/* Messages */}

                <div
                  className="  flex-1
    space-y-4
    overflow-y-auto
    p-4

lg:p-6

    scrollbar-thin
    [&::-webkit-scrollbar]:w-2
    [&::-webkit-scrollbar-track]:bg-transparent
    [&::-webkit-scrollbar-thumb]:rounded-full
    [&::-webkit-scrollbar-thumb]:bg-white/20
    hover:[&::-webkit-scrollbar-thumb]:bg-[#BEF264]/70
    [&::-webkit-scrollbar-thumb]:transition-colors

    [scrollbar-color:rgba(190,242,100,.6)_transparent]
  "
                >
                  {comments.map((message, i) => (
                    <motion.div
                      key={i}
                      initial={{
                        opacity: 0,
                        y: 15,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: i * 0.05,
                      }}
                      className="
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/5
                        p-4
                      "
                    >
                      <p className="poppins font-semibold text-[#BEF264]">
                        {message.user}
                      </p>

                      <p className="mt-2 text-sm text-white/75 albert">
                        {message.msg}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Input */}

                <div className="border-t border-white/10 p-5">
                  <input
                    placeholder="Send a message..."
                    value={comment}
                    className="
                      w-full
                      rounded-xl
                      border
                      border-white/10
                      bg-white/5
                      px-3 py-2

sm:px-4 sm:py-3
                      text-white
                      outline-none
                      transition
                      placeholder:text-white/40
                      focus:border-[#BEF264]
                      space
                    "
                    onChange={(e) => setComment(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        setComments((prev) => [
                          ...prev,
                          { user: "Guest", msg: comment },
                        ]);

                        setComment("");
                      }
                    }}
                  />
                </div>
              </aside>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Create Moment Bottom Sheet */}

      <CreateMomentSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        videoSrc={momentData.videoSrc}
        initialTime={momentData.timestamp}
      />
    </>
  );
}
