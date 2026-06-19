"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";

/* ═══════════════════════════════════════════════════════
   COLOR TOKENS
   ═══════════════════════════════════════════════════════ */
const C = {
  primary: "#06E6FF",
  secondary: "#3B82F6",
  accent: "#8B5CF6",
  navy: "#020617",
  gradient: "linear-gradient(135deg, #06E6FF, #3B82F6, #8B5CF6)",
};

/* ═══════════════════════════════════════════════════════
   CUSTOM SVG LOGOS
   ═══════════════════════════════════════════════════════ */
const Logos = [
  {
    name: "Supertech",
    svg: (
      <svg viewBox="0 0 120 30" className="h-7 w-auto fill-current">
        <path d="M15 5 L25 5 L20 15 L30 15 L15 28 L18 18 L8 18 Z" fill="url(#grad1)" />
        <text x="35" y="22" className="text-xl font-bold tracking-tight" fill="currentColor">Supertech</text>
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={C.primary} />
            <stop offset="100%" stopColor={C.secondary} />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "Aurobindo",
    svg: (
      <svg viewBox="0 0 120 30" className="h-7 w-auto fill-current">
        <circle cx="15" cy="15" r="10" fill="none" stroke="url(#grad2)" strokeWidth="3" />
        <circle cx="20" cy="15" r="10" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
        <text x="38" y="22" className="text-xl font-bold tracking-wide" fill="currentColor">Aurobindo</text>
        <defs>
          <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={C.secondary} />
            <stop offset="100%" stopColor={C.accent} />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "Flaxley Tyres",
    svg: (
      <svg viewBox="0 0 140 30" className="h-7 w-auto fill-current">
        <path d="M10 5 Q 25 5 25 15 T 10 25 Z" fill="url(#grad3)" />
        <path d="M15 5 Q 30 5 30 15 T 15 25 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeOpacity="0.5" />
        <text x="38" y="22" className="text-xl font-bold italic tracking-tighter" fill="currentColor">Flaxley Tyres</text>
        <defs>
          <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={C.accent} />
            <stop offset="100%" stopColor={C.primary} />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "ExxonMobil",
    svg: (
      <svg viewBox="0 0 140 30" className="h-7 w-auto fill-current">
        <rect x="5" y="5" width="20" height="20" rx="4" fill="url(#grad4)" />
        <path d="M10 10 L20 20 M20 10 L10 20" stroke="#020617" strokeWidth="3" strokeLinecap="round" />
        <text x="35" y="22" className="text-xl font-bold tracking-normal" fill="currentColor">ExxonMobil</text>
        <defs>
          <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={C.primary} />
            <stop offset="100%" stopColor={C.accent} />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "GoGuardian",
    svg: (
      <svg viewBox="0 0 140 30" className="h-7 w-auto fill-current">
        <path d="M15 2 L28 8 L28 20 Q15 28 15 28 Q2 20 2 8 Z" fill="url(#grad5)" />
        <circle cx="15" cy="13" r="4" fill="#020617" />
        <text x="36" y="22" className="text-xl font-bold tracking-tight" fill="currentColor">GoGuardian</text>
        <defs>
          <linearGradient id="grad5" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={C.secondary} />
            <stop offset="100%" stopColor={C.primary} />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "Vertex",
    svg: (
      <svg viewBox="0 0 110 30" className="h-7 w-auto fill-current">
        <path d="M5 25 L15 5 L25 25" fill="none" stroke="url(#grad6)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 15 L25 5 L35 25" fill="none" stroke="currentColor" strokeWidth="2" strokeOpacity="0.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="40" y="22" className="text-xl font-bold uppercase tracking-widest" fill="currentColor">Vertex</text>
        <defs>
          <linearGradient id="grad6" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={C.primary} />
            <stop offset="100%" stopColor={C.secondary} />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

/* ═══════════════════════════════════════════════════════
   ANIMATED COUNTER
   ═══════════════════════════════════════════════════════ */
function Counter({ value, suffix, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-baseline gap-1">
        <span className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent" style={{ backgroundImage: C.gradient }}>
          {value}
        </span>
        <span className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">{suffix}</span>
      </div>
      <span className="text-sm text-slate-500 dark:text-gray-400 mt-2 uppercase tracking-widest font-semibold">{label}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PREMIUM LOGO CARD (CSS Optimized)
   ═══════════════════════════════════════════════════════ */
function LogoCard({ logo }) {
  return (
    <div
      className="group relative flex-shrink-0 w-[280px] h-[120px] rounded-2xl cursor-pointer transition-transform duration-300 hover:scale-[1.03] active:scale-95 hover:z-20"
    >
      <div
        className="absolute inset-0 rounded-2xl overflow-hidden flex items-center justify-center transition-all duration-500 bg-slate-50/80 dark:bg-[#0a1225]/80 border border-slate-200 dark:border-white/[0.05] group-hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
      >
        {/* Ambient glow beneath logo */}
        <div
          className="absolute pointer-events-none z-0 rounded-full w-[80%] h-[80%] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle,rgba(6,230,255,0.2),transparent_70%)] blur-[15px]"
        />

        {/* Logo container */}
        <div
          className="relative z-10 transition-all duration-500 text-slate-500 dark:text-gray-500 group-hover:text-slate-900 dark:group-hover:text-white group-hover:scale-105"
        >
          {logo.svg}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   INFINITE MARQUEE (CSS Optimized)
   ═══════════════════════════════════════════════════════ */
function InfiniteMarquee() {
  const duplicatedLogos = [...Logos, ...Logos, ...Logos, ...Logos, ...Logos, ...Logos];

  return (
    <div className="relative overflow-hidden py-10 w-full hover-pause mask-grad select-none">
      {/* Edge fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-20 pointer-events-none bg-gradient-to-r from-background to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-20 pointer-events-none bg-gradient-to-l from-background to-transparent" />

      <div className="flex gap-8 px-4 w-max animate-infinite-marquee">
        {duplicatedLogos.map((logo, idx) => (
          <LogoCard key={`${logo.name}-${idx}`} logo={logo} />
        ))}
      </div>
      
      {/* Embedded styles for GPU-accelerated seamless loops and side masks */}
      <style dangerouslySetInnerHTML={{
          __html: `
          .mask-grad {
              mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
              -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          }
          .hover-pause:hover .animate-infinite-marquee {
              animation-play-state: paused;
          }
          @keyframes infinite-marquee {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(-50%, 0, 0); }
          }
          .animate-infinite-marquee {
              animation: infinite-marquee 40s linear infinite;
              will-change: transform;
          }
      `}} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function TrustedClients() {
  const sectionRef = useRef(null);

  return (
    <section ref={sectionRef} className="relative py-10 md:py-14 lg:py-20 overflow-hidden bg-background border-b border-slate-200 dark:border-white/5 transition-colors duration-300">
      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Aurora */}
        <div className="absolute top-0 left-1/4 w-[800px] h-[600px] rounded-full opacity-[0.03]" style={{ background: `radial-gradient(ellipse, ${C.primary}, transparent 70%)`, filter: "blur(120px)" }} />
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[600px] rounded-full opacity-[0.03]" style={{ background: `radial-gradient(ellipse, ${C.accent}, transparent 70%)`, filter: "blur(120px)" }} />
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-[0.015] mix-blend-screen" style={{ backgroundImage: `linear-gradient(${C.primary}10 1px, transparent 1px), linear-gradient(90deg, ${C.primary}10 1px, transparent 1px)`, backgroundSize: "40px 40px", transform: "perspective(1000px) rotateX(60deg) translateY(-100px) translateZ(-200px)" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 mb-[clamp(1rem,2vw,2rem)] text-center">
        <div
          className="flex flex-col items-center"
        >

          
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold text-foreground leading-tight mb-6 max-w-3xl">
            Powering digital transformation for startups, enterprises, and global organizations.
          </h2>
        </div>

        {/* Live Counters */}
        <div
          className="mt-10 md:mt-16 pt-8 md:pt-12 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 transition-colors duration-300"
        >
          <Counter value={500} suffix="+" label="Projects Delivered" />
          <Counter value={120} suffix="+" label="Enterprise Clients" />
          <Counter value={98} suffix="%" label="Client Satisfaction" />
        </div>
      </div>

      <div className="relative z-10 mt-10 md:mt-16">
        <InfiniteMarquee />
      </div>
    </section>
  );
}
