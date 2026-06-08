"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", href: "#" },
  { name: "Story", href: "#story" },
  { name: "Gallery", href: "#gallery" },
  { name: "Credits", href: "#credits" },
];

export default function Navbar() {
  const [activeItem, setActiveItem] = useState("Home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-8 left-0 right-0 z-[100] px-6 select-none pointer-events-none"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Glass Container */}
        <div
          className={`flex items-center gap-8 px-6 py-2.5 rounded-full transition-all duration-500 border
          ${
            isScrolled
              ? "bg-black/40 backdrop-blur-2xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.8)]"
              : "bg-white/5 backdrop-blur-xl border-white/5 shadow-none"
          } ring-1 ring-emerald-500/10`}
        >
          {/* Logo Section */}
          <div className="flex items-center gap-3 pr-4 border-r border-white/10 group cursor-pointer">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 bg-emerald-500 rounded-full blur-[8px] opacity-40 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)] flex items-center justify-center font-bold text-black text-[10px]">
                FOT
              </div>
            </div>
            <span className="text-white font-bold tracking-tight text-sm hidden sm:inline-block">
              FOT <span className="text-emerald-400 font-light">FRESHERS</span>
            </span>
          </div>

          {/* Desktop Navigation Items */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setActiveItem(item.name)}
                className={`relative px-4 py-1.5 text-xs font-medium tracking-wide transition-colors duration-300
                ${activeItem === item.name ? "text-white" : "text-white/40 hover:text-white/70"}`}
              >
                {activeItem === item.name && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/10 rounded-full border border-white/10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1 group"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div
              className={`h-[1px] w-5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 translate-y-[5px]" : ""}`}
            />
            <div
              className={`h-[1px] w-5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : ""}`}
            />
            <div
              className={`h-[1px] w-5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "-rotate-45 -translate-y-[5px]" : ""}`}
            />
          </button>
        </div>

        {/* Action Button */}
        <div className="hidden md:block">
          <button className="relative group overflow-hidden bg-white/10 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/40 text-white px-6 py-2.5 rounded-full text-[10px] font-bold tracking-[0.2em] backdrop-blur-md transition-all duration-500 uppercase h-full flex items-center">
            <div className="absolute inset-0 bg-emerald-500/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative z-10">Secure Pass</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="absolute top-20 left-6 right-6 p-4 rounded-3xl bg-black/80 backdrop-blur-3xl border border-white/10 sm:hidden flex flex-col gap-2 shadow-2xl pointer-events-auto"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => {
                  setActiveItem(item.name);
                  setIsMobileMenuOpen(false);
                }}
                className="px-6 py-4 rounded-2xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-all"
              >
                {item.name}
              </a>
            ))}
            <button className="mt-2 w-full bg-emerald-500 text-black font-bold py-4 rounded-2xl text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              Secure Pass
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
