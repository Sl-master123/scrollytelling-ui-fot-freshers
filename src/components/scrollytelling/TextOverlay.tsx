"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface TextOverlayProps {
  progress: MotionValue<number>;
}

interface GlassPanelProps {
  progress: MotionValue<number>;
  inputRange: [number, number, number, number];
  title: string;
  subtitle?: string;
  details?: string[];
  side: "left" | "right";
}

const GlassPanel = ({
  progress,
  inputRange,
  title,
  subtitle,
  details,
  side,
}: GlassPanelProps) => {
  const opacity = useTransform(progress, inputRange, [0, 1, 1, 0]);
  const translateX = useTransform(
    progress,
    inputRange,
    side === "left" ? [-100, 0, 0, -100] : [100, 0, 0, 100],
  );

  return (
    <motion.div
      style={{
        opacity,
        x: translateX,
      }}
      className={`absolute top-0 bottom-0 ${
        side === "left" ? "left-0 pl-12 md:pl-24" : "right-0 pr-12 md:pr-24"
      } flex items-center w-full md:w-[45%] pointer-events-none`}
    >
      <div className="relative group overflow-hidden bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-emerald-500/20 w-full max-w-lg">
        {/* Liquid Gradient Glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-[80px] group-hover:bg-emerald-500/30 transition-colors duration-700" />

        <div className="relative z-10">
          <motion.span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] font-bold tracking-widest text-emerald-400 uppercase mb-6">
            EST. 2025
          </motion.span>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {title}
          </h2>

          <p className="text-lg md:text-xl text-emerald-300 font-light tracking-wide mb-8">
            {subtitle}
          </p>

          {details && (
            <div className="space-y-4">
              {details.map((detail, i) => (
                <div key={i} className="flex items-center gap-4 group/item">
                  <div className="h-[2px] w-4 bg-emerald-500/40 group-hover/item:w-8 transition-all duration-300" />
                  <span className="text-sm text-white/50 group-hover/item:text-white/80 transition-colors">
                    {detail}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function TextOverlay({ progress }: TextOverlayProps) {
  return (
    <div className="absolute inset-0 z-20 overflow-hidden">
      {/* SECTION 1: INTRODUCTION - LEFT SIDE */}
      <GlassPanel
        progress={progress}
        side="left"
        inputRange={[0.02, 0.08, 0.18, 0.25]}
        title="A Night to Celebrate New Beginnings"
        subtitle="FOT Freshers' Night"
        details={[
          "To 22/23 BATCH",
          "Faculty of Technology | Rajarata University",
          "Presented by 21/22 Batch",
          "Innovation • Friendship • Memories",
        ]}
      />

      {/* SECTION 2: THE PORTAL - CENTER (MINIMAL) */}
      <motion.div
        style={{
          opacity: useTransform(
            progress,
            [0.3, 0.35, 0.45, 0.55],
            [0, 1, 1, 0],
          ),
        }}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
      >
        <div className="text-center">
          <h2 className="text-2xl md:text-4xl font-light tracking-[0.4em] text-white/40 uppercase">
            Initiating Transfer
          </h2>
          <div className="mt-4 h-1 w-32 bg-emerald-500/20 mx-auto overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-emerald-500 shadow-[0_0_10px_#10b981]"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
