"use client";

import React from "react";
import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section className="relative py-32 px-6 bg-[#050505] overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[900px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "circOut" }}
          className="relative bg-white/[0.02] backdrop-blur-2xl border border-white/5 rounded-[3rem] p-8 md:p-16 shadow-2xl ring-1 ring-white/10"
        >
          {/* Tagline */}
          <motion.p
            className="text-emerald-400 font-mono text-xs tracking-[0.3em] uppercase mb-6 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Igniting the Light of a New Beginning
          </motion.p>

          {/* Title */}
          <h2 className="text-4xl md:text-6xl font-bold text-white text-center tracking-tight mb-16 leading-tight">
            A Night to Celebrate <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-200 to-white/50">
              New Beginnings
            </span>
          </h2>

          {/* Content Wrapper */}
          <div className="space-y-12 text-lg md:text-xl leading-relaxed text-white/70 font-light">
            {/* English Content */}
            <div className="space-y-6 border-l border-emerald-500/20 pl-6 md:pl-10">
              <p>
                The Faculty of Technology at Rajarata University of Sri Lanka
                lit up with joy and excitement during Fresher's Night 2025, a
                night dedicated to welcoming the newest members into the FOT
                family.
              </p>
              <p>
                The atmosphere was filled with vibrant performances, cheerful
                music, creativity, energy and togetherness. Every moment became
                part of a memorable celebration that marked the beginning of a
                new university journey.
              </p>
              <p className="text-white/40 text-base italic">
                Captured through the lens of FOT Media, every smile and every
                special moment was preserved as part of this unforgettable
                welcome.
              </p>
            </div>

            {/* Divider */}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            {/* Sinhala Content */}
            <div className="space-y-6 text-right pr-6 md:pr-10 border-r border-emerald-500/20 sinhala-text italic">
              <p dir="rtl" className="leading-widest">
                ශ්‍රී ලංකා රජරට විශ්ව විද්‍යාලයේ තාක්ෂණ පීඨ ශිෂ්‍ය සංගමයේ
                ප්‍රධානත්වයෙන් සංවිධානය කරනු ලැබූ හා 21/22 කණ්ඩායම මූලිකත්වය ගෙන
                22/23 කණ්ඩායමේ සහෝදරත්වය වෙනුවෙන් 2025 නවකයන්ගේ රාත්‍රිය
                විචිත්‍රවත් අන්දමින් පැවැත්වුණි.
              </p>
              <p dir="rtl" className="leading-widest">
                නැටුම්, ගැයුම්, සතුට පිරුණු සුන්දර වූ හරිතවත් රාත්‍රියක සොඳුරු
                මතකයන් තාක්ෂණ පීඨයේ සියලු සහෝදරත්වයේ මතකයේ රැඳී තිබෙනු
                නොඅනුමානය.
              </p>
            </div>
          </div>

          {/* Footer / Credits */}
          <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                <span className="text-emerald-400 font-bold text-xs">VK</span>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">
                  Designer
                </p>
                <p className="text-white font-medium">Vikum Kalhara</p>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">
                Organization
              </p>
              <p className="text-emerald-400/80 font-semibold text-sm">
                FOT Students' Union
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
