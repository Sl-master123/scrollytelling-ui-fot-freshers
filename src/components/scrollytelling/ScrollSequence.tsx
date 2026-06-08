"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface ScrollSequenceProps {
  frameCount?: number;
  scrollProgress?: any;
}

const BUFFER_SIZE = 12; // Lower buffer for better performance
const UNLOAD_THRESHOLD = 40; // Clean up more aggressively

export default function ScrollSequence({
  frameCount = 240,
  scrollProgress: externalScroll,
}: ScrollSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const loadingRef = useRef<Set<number>>(new Set());
  const [loadedCount, setLoadedCount] = useState(0);
  const [currentFrameNum, setCurrentFrameNum] = useState(0);
  const [scrollValue, setScrollValue] = useState(0);
  const lastDrawnFrameRef = useRef(-1);
  const animationFrameRef = useRef<number | null>(null);

  // Use internal scroll only if external is missing
  const { scrollYProgress: internalScroll } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const activeScroll = externalScroll || internalScroll;

  // Map scroll (0-1) to frame indices (0-239)
  const frameIndex = useTransform(activeScroll, [0, 1], [0, frameCount - 1]);

  // Load a single frame on demand
  const loadFrame = useCallback(
    (frameNum: number) => {
      if (frameNum < 0 || frameNum >= frameCount) return;
      if (imagesRef.current.has(frameNum)) return;
      if (loadingRef.current.has(frameNum)) return;

      loadingRef.current.add(frameNum);

      const img = new Image();

      // Filename: 00001.png - 00240.png
      const filename = (frameNum + 1).toString().padStart(5, "0") + ".png";
      const imagePath = `/frames/${filename}`;

      img.onload = () => {
        imagesRef.current.set(frameNum, img);
        loadingRef.current.delete(frameNum);
        setLoadedCount(imagesRef.current.size);

        // If we just loaded the frame we should be showing, draw it
        if (frameNum === Math.round(frameIndex.get())) {
          drawFrame(frameNum);
        }
      };

      img.onerror = () => {
        console.error(`Failed to load frame ${frameNum} at ${imagePath}`);
        loadingRef.current.delete(frameNum);
      };

      img.src = imagePath;
    },
    [frameCount, frameIndex],
  ); // Now depends on frameIndex.get()

  // Render to canvas
  const drawFrame = useCallback((frameNum: number) => {
    if (!canvasRef.current) return;

    const img = imagesRef.current.get(frameNum);
    if (!img) return;

    // Don't redraw if same frame
    if (frameNum === lastDrawnFrameRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    // Handle high-DPI displays
    const width = Math.floor(rect.width * dpr);
    const height = Math.floor(rect.height * dpr);

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const imgProp = img.width / img.height;
    const canvasProp = canvas.width / canvas.height;
    let drawW, drawH;

    if (imgProp > canvasProp) {
      drawW = canvas.width;
      drawH = canvas.width / imgProp;
    } else {
      drawH = canvas.height;
      drawW = canvas.height * imgProp;
    }

    const x = (canvas.width - drawW) / 2;
    const y = (canvas.height - drawH) / 2;

    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    animationFrameRef.current = requestAnimationFrame(() => {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, drawW, drawH);
      lastDrawnFrameRef.current = frameNum;
      animationFrameRef.current = null;
    });
  }, []);

  // Track Frame Index Changes
  useMotionValueEvent(frameIndex, "change", (latestVal: number) => {
    const frameNum = Math.floor(latestVal);
    setScrollValue(latestVal / (frameCount - 1));

    if (frameNum !== currentFrameNum) {
      setCurrentFrameNum(frameNum);

      // Load buffer
      loadFrame(frameNum);
      for (let i = 1; i <= BUFFER_SIZE; i++) {
        if (frameNum + i < frameCount) loadFrame(frameNum + i);
        if (frameNum - i >= 0) loadFrame(frameNum - i);
      }

      // Memory Management
      if (imagesRef.current.size > UNLOAD_THRESHOLD) {
        imagesRef.current.forEach((_, key) => {
          if (Math.abs(key - frameNum) > UNLOAD_THRESHOLD) {
            imagesRef.current.delete(key);
          }
        });
      }
    }
  });

  // Keep drawing as state updates
  useEffect(() => {
    drawFrame(currentFrameNum);
  }, [currentFrameNum, drawFrame]);

  // Initial Preload Priority
  useEffect(() => {
    console.log("[Init] Starting priority preload...");
    for (let i = 0; i < 30; i++) {
      loadFrame(i);
    }
  }, [loadFrame]);

  // Handle Rezising
  useEffect(() => {
    const handleResize = () => drawFrame(currentFrameNum);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentFrameNum, drawFrame]);

  return (
    <div ref={containerRef} className="relative w-full h-[2400vh] bg-black">
      {/* Loading overlay - only show if first frame isn't ready */}
      {loadedCount < 5 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white">
          <div className="text-center animate-pulse">
            <p className="text-xl tracking-widest font-light">
              CALIBRATING EXPERIENCE
            </p>
            <p className="mt-2 text-emerald-500 font-mono text-sm">
              {loadedCount}/240
            </p>
          </div>
        </div>
      )}

      {/* Sticky Canvas Container */}
      <div className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Subtle vignette for focus */}
        <div className="absolute inset-0 z-[5] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)]" />
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Debug Info Panel (Hidden in Production) */}
      <div className="fixed bottom-4 right-4 bg-black/90 border border-emerald-500 rounded-lg p-3 text-emerald-400 text-xs font-mono z-40 max-w-[240px]">
        <div className="font-bold text-emerald-300 border-b border-emerald-500/30 pb-1 mb-2">
          SEQUENCE DEBUG
        </div>
        <div className="grid grid-cols-2 gap-y-1">
          <span>Frame:</span>{" "}
          <span className="text-white text-right">
            {currentFrameNum + 1}/{frameCount}
          </span>
          <span>Cached:</span>{" "}
          <span className="text-white text-right">{loadedCount}</span>
          <span>Scroll:</span>{" "}
          <span className="text-white text-right">
            {scrollValue.toFixed(4)}
          </span>
        </div>
        <div className="mt-2 text-[10px] text-emerald-500/70 border-t border-emerald-500/30 pt-1 italic">
          Files: 00001.png...00240.png
        </div>
      </div>
    </div>
  );
}
