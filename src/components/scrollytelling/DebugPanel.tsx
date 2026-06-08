"use client";

import { useState, useEffect } from "react";

export default function DebugPanel() {
  const [frameStats, setFrameStats] = useState({
    loaded: 0,
    failed: 0,
    total: 240,
  });
  const [scrollInfo, setScrollInfo] = useState({
    progress: 0,
    frameIndex: 0,
  });

  useEffect(() => {
    // Test image loading
    const testImages = async () => {
      let loaded = 0;
      let failed = 0;

      for (let i = 1; i <= 10; i++) {
        const indexStr = i.toString().padStart(5, "0");
        const url = `/frames/${indexStr}.png`;
        try {
          const img = new Image();
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = url;
          });
          loaded++;
          console.log(`✅ Loaded: ${url}`);
        } catch (error) {
          failed++;
          console.error(`❌ Failed: ${url}`);
        }
      }

      setFrameStats({ loaded, failed, total: 10 });
    };

    testImages();

    // Listen to console logs for scroll updates
    const originalLog = console.log;
    const originalWarn = console.warn;

    console.log = (...args) => {
      originalLog(...args);
      if (args[0]?.toString().includes("Frame Update:")) {
        const match = args[0]?.toString().match(/Frame Update: (\d+)/);
        if (match) {
          setScrollInfo((prev) => ({
            ...prev,
            frameIndex: parseInt(match[1]),
          }));
        }
      }
    };

    return () => {
      console.log = originalLog;
      console.warn = originalWarn;
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 bg-black/90 text-white p-4 rounded-lg border border-emerald-500 text-xs font-mono z-40 max-w-xs">
      <div className="mb-2 font-bold text-emerald-400">DEBUG PANEL</div>
      <div className="space-y-1">
        <div>
          📁 Images Tested: {frameStats.loaded}/{frameStats.total}
        </div>
        <div>❌ Failed: {frameStats.failed}</div>
        <div>🎬 Current Frame: {scrollInfo.frameIndex}</div>
        <div className="mt-2 pt-2 border-t border-emerald-500 text-xs">
          <div>✓ Open DevTools (F12)</div>
          <div>✓ Check Console tab</div>
          <div>✓ Look for [Preload] logs</div>
        </div>
      </div>
    </div>
  );
}
