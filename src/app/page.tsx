"use client";

import ScrollSequence from "@/components/scrollytelling/ScrollSequence";
import TextOverlay from "@/components/scrollytelling/TextOverlay";
import StorySection from "@/components/scrollytelling/StorySection";
import Navbar from "@/components/ui/Navbar";
import { useScroll } from "framer-motion";

export default function Home() {
  // Use global window scroll
  const { scrollYProgress } = useScroll();

  return (
    <main className="relative bg-[#050505] min-h-screen selection:bg-emerald-500/30">
      <Navbar />

      {/* 
        The ScrollSequence provides the scrollable height (2400vh).
      */}
      <ScrollSequence frameCount={240} scrollProgress={scrollYProgress} />

      {/* Overlays synchronized to same scroll progress */}
      <div className="fixed inset-0 pointer-events-none z-20">
        <TextOverlay progress={scrollYProgress} />
      </div>

      {/* 
          Story Section - Placed after the 2400vh animation height 
          It will naturally appear as the user scrolls past the sequence.
      */}
      <StorySection />

      {/* Futuristic Accents */}
      <div className="fixed bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black to-transparent pointer-events-none z-10 opacity-80" />

      {/* Subtle ambient green glow in corners */}
      <div className="fixed -top-40 -left-40 w-96 h-96 bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed -bottom-40 -right-40 w-96 h-96 bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />
    </main>
  );
}
