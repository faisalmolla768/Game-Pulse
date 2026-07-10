"use client";

import { LucideIcon } from "lucide-react";

interface IconButtonProps {
  icon: LucideIcon;
  size?: number;
  round?: string;
  border?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

export default function IconButton({
  icon: Icon,
  size = 22,
  round = "rounded-lg",
  border = true,
  onClick,
  children,
}: IconButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`group relative flex h-11 w-11 cursor-pointer items-center justify-center ${round} ${border ? "border border-[#BEF264]/30" : "border-0 hover:border transition"} bg-white/5 backdrop-blur-md transition-all duration-300 hover:border-[#BEF264] hover:bg-[#BEF264]/15 hover:shadow-[0_0_20px_rgba(190,242,100,0.25)]`}
    >
      <Icon
        size={size}
        className="text-white transition-colors duration-300 group-hover:text-F[#BEF264]"
      />

      {children}
    </button>
  );
}
