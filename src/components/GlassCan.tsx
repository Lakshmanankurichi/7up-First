/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useTransform, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { sfx } from "./AudioEngine";
import { Flavor } from "../types";

interface GlassCanProps {
  scrollProgress: number;
  activeFlavor: Flavor;
}

export default function GlassCan({ scrollProgress, activeFlavor }: GlassCanProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasPopped, setHasPopped] = useState(false);
  const [hasPoured, setHasPoured] = useState(false);

  // Audio triggers corresponding to scroll milestones
  useEffect(() => {
    // Scene 2 opening (around 0.17 to 0.22 scrollProgress)
    if (scrollProgress >= 0.16 && !hasPopped) {
      sfx.playPop();
      setHasPopped(true);
    } else if (scrollProgress < 0.14 && hasPopped) {
      setHasPopped(false); // reset if user scrolls back up
    }

    // Scene 4 pouring (around 0.51 to 0.55 scrollProgress)
    if (scrollProgress >= 0.52 && !hasPoured) {
      sfx.playPour();
      setHasPoured(true);
    } else if (scrollProgress < 0.48 && hasPoured) {
      setHasPoured(false); // reset if user scrolls back up
    }

    // Adapt background fizz audio density to scroll speeds
    if (scrollProgress > 0.05 && scrollProgress < 0.95) {
      sfx.setFizzVolume(0.12 + Math.abs(scrollProgress - 0.5) * 0.2);
    } else {
      sfx.setFizzVolume(0.01);
    }
  }, [scrollProgress, hasPopped, hasPoured]);

  // Interpolating the Can variables across the 6 major Scenes:
  // Scene 1 [0 - 0.15]: Centered, rotating slowly
  // Scene 2 [0.15 - 0.25]: Zooming in for POP
  // Scene 3 [0.25 - 0.50]: Flying back & rotating deeply
  // Scene 4 [0.50 - 0.70]: Floating on top right, rotating to pour
  // Scene 5 [0.70 - 0.90]: Flying through the Aurora
  // Scene 6 [0.90 - 1.0]: Lands on the bottom icy spotlight

  const scrollAnchors = [0, 0.15, 0.25, 0.5, 0.7, 0.9, 1.0];

  // 1. Can positions (X, Y, Z translation, scale & rotation)
  const canX = useTransform(
    useScroll().scrollYProgress,
    scrollAnchors,
    ["0%", "0%", "-10%", "30%", "-40%", "0%", "0%"]
  );

  const canY = useTransform(
    useScroll().scrollYProgress,
    scrollAnchors,
    ["0vh", "-5vh", "0vh", "-12vh", "15vh", "5vh", "2vh"]
  );

  const scale = useTransform(
    useScroll().scrollYProgress,
    scrollAnchors,
    [1.0, 1.35, 0.75, 0.85, 0.65, 1.05, 1.1]
  );

  // 3D Rotations (using Degrees)
  const rotateX = useTransform(
    useScroll().scrollYProgress,
    scrollAnchors,
    [12, 0, -25, -15, 30, 10, 10]
  );

  const rotateY = useTransform(
    useScroll().scrollYProgress,
    scrollAnchors,
    [25, 5, 180, -35, 120, -10, 0]
  );

  const rotateZ = useTransform(
    useScroll().scrollYProgress,
    scrollAnchors,
    [0, 5, -35, -78, 45, -5, 0] // tilts -78 degrees at pouring!
  );

  // Render variables for sub elements
  const tabLiftAngle = useTransform(
    useScroll().scrollYProgress,
    [0.15, 0.22, 0.28],
    [0, 65, 65]
  );

  const canBrightness = useTransform(
    useScroll().scrollYProgress,
    [0, 0.5, 0.7, 0.9],
    ["brightness(100%)", "brightness(110%)", "brightness(90%)", "brightness(103%)"]
  );

  // Bubble stream density calculation for pour
  const streamAlpha = useTransform(
    useScroll().scrollYProgress,
    [0.5, 0.53, 0.67, 0.7],
    [0, 1, 1, 0]
  );

  // Highball glass appearing on Scene 4
  const glassOpacity = useTransform(
    useScroll().scrollYProgress,
    [0.45, 0.52, 0.68, 0.72],
    [0, 1, 1, 0]
  );

  const glassY = useTransform(
    useScroll().scrollYProgress,
    [0.45, 0.52, 0.68, 0.72],
    ["35px", "0px", "0px", "-35px"]
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-screen z-10 flex items-center justify-center pointer-events-none select-none overflow-hidden"
    >
      <div className="relative w-full h-full max-w-7xl mx-auto flex items-center justify-center">
        {/* Dynamic Pour Stream (Pours Soda into the highball glass) Scene 4 */}
        <motion.div
          style={{ opacity: streamAlpha }}
          className="absolute z-0 flex flex-col items-center justify-start pointer-events-none left-[38%] md:left-[43%] top-[34vh] md:top-[38vh] w-[14vw] md:w-[8vw] h-[35vh] overflow-hidden"
        >
          {/* Animated Liquid Ribbons */}
          <svg className="w-full h-full transform -rotate-12" viewBox="0 0 100 200" fill="none">
            <path
              d="M 50 0 C 80 50, 20 150, 50 200"
              stroke="#00D84A"
              strokeWidth="14"
              strokeLinecap="round"
              className="opacity-95"
            />
            <path
              d="M 46 0 C 70 60, 30 140, 46 200"
              stroke="#FFE84A"
              strokeWidth="5"
              strokeLinecap="round"
              className="opacity-90"
            />
            <path
              d="M 54 0 C 60 70, 40 130, 54 200"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              className="opacity-75"
            />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-b from-[#00D84A]/30 via-transparent to-[#FFE84A]/30 animate-pulse pointer-events-none" />
        </motion.div>

        {/* Clear Glass highball glass - floats on Scene 4 to accept pour */}
        <motion.div
          style={{ opacity: glassOpacity, y: glassY }}
          className="absolute left-[20%] md:left-[30%] top-[40vh] md:top-[43vh] z-0 pointer-events-none"
        >
          <div className="relative w-28 md:w-36 h-48 md:h-60 border-2 border-white/20 rounded-b-3xl rounded-t-lg bg-gradient-to-b from-white/5 to-[#00D84A]/10 backdrop-blur-md shadow-2xl flex flex-col justify-end p-2 overflow-hidden">
            {/* Liquid filling animation inside glass */}
            <motion.div
              initial={{ height: "10%" }}
              animate={scrollProgress >= 0.52 ? { height: "70%" } : { height: "10%" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="w-full rounded-b-2xl relative overflow-hidden flex flex-col justify-end"
              style={{
                background: `linear-gradient(0deg, ${activeFlavor.secColor}ee 0%, ${activeFlavor.color}dd 80%, ${activeFlavor.accentColor}ff 100%)`
              }}
            >
              {/* Rising bubbles within glass */}
              <div className="absolute inset-0 flex justify-around">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <div
                    key={idx}
                    className="w-1 md:w-1.5 h-1 md:h-1.5 bg-white rounded-full animate-bounce"
                    style={{
                      animationDelay: `${idx * 0.15}s`,
                      animationDuration: `${0.8 + Math.random() * 0.8}s`,
                      opacity: 0.6 + Math.random() * 0.4,
                    }}
                  />
                ))}
              </div>
              <div className="absolute top-0 left-0 w-full h-2 md:h-3 bg-white/70 animate-pulse" />
            </motion.div>
            
            {/* Reflection shine */}
            <div className="absolute right-2 top-0 w-1/4 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12" />
          </div>
        </motion.div>

        {/* Central 3D Styled 7UP Chilled Can Component */}
        <motion.div
          style={{
            x: canX,
            y: canY,
            scale,
            rotateX,
            rotateY,
            rotateZ,
            filter: canBrightness,
          }}
          className="relative w-[34vh] h-[64vh] md:w-[35vh] md:h-[66vh] flex items-center justify-center transform-gpu shadow-[0_50px_100px_-20px_rgba(0,18,6,0.65)]"
        >
          {/* Can Aluminum Cylinder wrapper */}
          <div
            className="relative w-full h-full rounded-[45px] overflow-hidden border border-white/20 flex flex-col shadow-inner transition-colors duration-500"
            style={{ backgroundColor: activeFlavor.secColor }}
          >
            {/* Metallic shine reflection sheen overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/15 via-transparent to-black/35 z-20 pointer-events-none" />
            <div className="absolute left-[30%] top-0 w-[15%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 z-20 pointer-events-none" />
            <div className="absolute left-[5%] top-0 w-[4%] h-full bg-white/15 z-20 pointer-events-none" />

            {/* Frosty dynamic condensation sparkles */}
            <div className="absolute inset-0 bg-radial-at-t from-white/5 via-transparent to-black/10 z-10 pointer-events-none" />

            {/* Physical Droplets of Condensation */}
            <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
              {[...Array(28)].map((_, i) => {
                const dropletSize = 2 + (i % 3);
                const randomX = (i * 7) % 90;
                const randomY = (i * 13) % 95;
                const shimmerDelay = (i * 0.2).toFixed(1);
                return (
                  <div
                    key={i}
                    className="absolute bg-white/80 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.15)] animate-pulse"
                    style={{
                      width: `${dropletSize}px`,
                      height: `${dropletSize + 1}px`,
                      left: `${5 + randomX}%`,
                      top: `${3 + randomY}%`,
                      opacity: 0.4 + (i % 6) * 0.1,
                      animationDelay: `${shimmerDelay}s`,
                    }}
                  />
                );
              })}
            </div>

            {/* Aluminum Can Top Bevel Cap */}
            <div className="h-[22px] bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-500 relative flex items-center justify-center border-b border-black/20">
              <div className="w-[85%] h-[80%] rounded-full bg-zinc-600 border border-zinc-400 overflow-hidden flex items-center justify-center relative">
                {/* Can tab - animated popping tab */}
                <motion.div
                  style={{ rotateX: tabLiftAngle }}
                  className="w-[28%] h-[60%] bg-zinc-300 border border-zinc-500 rounded-lg absolute top-1 origin-top transform-gpu flex flex-col justify-end p-0.5"
                >
                  <div className="w-full h-2 bg-zinc-500 rounded-sm" />
                </motion.div>
                {/* Pop opening mouth hole */}
                <div className="w-[30%] h-[35%] bg-black rounded-full absolute bottom-2 left-[35%] opacity-90 border border-zinc-700" />
              </div>
            </div>

            {/* Primary Can Label Body Wrap */}
            <div
              className="flex-1 relative flex flex-col items-center justify-between p-7 overflow-hidden transition-all duration-700"
              style={{
                background: `linear-gradient(180deg, ${activeFlavor.color} 0%, ${activeFlavor.secColor} 60%, #001206 100%)`
              }}
            >
              {/* Dynamic decorative vector background lines */}
              <div className="absolute -top-[10%] -left-[10%] w-[120%] h-[120%] opacity-20 pointer-events-none">
                <svg className="w-full h-full scale-125 rotate-12" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M 0 20 Q 30 50, 100 10 M 0 50 Q 70 80, 100 40 M 0 90 Q 50 110, 100 80" stroke="#FFE84A" strokeWidth="2" fill="none" />
                </svg>
              </div>

              {/* Lemon/Lime subtle background motifs */}
              <div
                className="absolute right-4 top-16 w-16 h-16 rounded-full border border-white/5 opacity-40 flex items-center justify-center transition-colors duration-500"
                style={{ backgroundColor: `${activeFlavor.accentColor}1c` }}
              >
                <div className="w-12 h-12 rounded-full border-2 border-white/10" />
              </div>
              <div
                className="absolute left-6 bottom-24 w-20 h-20 rounded-full border border-white/5 opacity-35 flex items-center justify-center transition-colors duration-500"
                style={{ backgroundColor: `${activeFlavor.color}1c` }}
              >
                <div className="w-16 h-16 rounded-full border-2 border-white/10" />
              </div>

              {/* Sub-header Brand phrase */}
              <span className="font-mono text-[9px] tracking-[0.25em] text-white/50 text-center relative z-10 select-none">
                NATURAL CHILLED BLEND
              </span>

              {/* Center 7UP Logo Layout (Vector detailed lockup) */}
              <div className="relative w-full flex-1 flex flex-col items-center justify-center select-none py-4">
                {/* Neon glow backing circles */}
                <div className="absolute w-44 h-44 rounded-full bg-gradient-to-br from-[#FFE84A]/15 to-[#00D84A]/30 blur-2xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

                <div className="relative scale-110 flex items-center justify-center">
                  {/* Huge bold structural "7" */}
                  <h1 className="font-sora text-[11rem] font-extrabold leading-none italic text-white drop-shadow-[0_12px_15px_rgba(0,40,20,0.55)] tracking-tighter select-none">
                    7
                  </h1>

                  {/* Red dot brand icon positioned perfectly inside 7 */}
                  <div className="absolute right-1 -bottom-1 w-14 h-14 bg-red-600 rounded-full border-4 border-white flex items-center justify-center shadow-lg transform rotate-12">
                    <span className="font-display font-black text-white text-lg tracking-wider">UP</span>
                  </div>
                </div>

                {/* Sparkling text subtitle */}
                <p className="mt-5 font-display text-white text-xs md:text-sm font-semibold tracking-[0.25em] uppercase drop-shadow text-center">
                  {activeFlavor.name} <span style={{ color: activeFlavor.accentColor }}>&amp;</span> CO
                </p>
              </div>

              {/* Can Bottom nutritional accent */}
              <div className="w-full flex justify-between items-end border-t border-white/10 pt-2.5 relative z-10">
                <div className="text-left font-sans text-white/40 leading-none">
                  <p className="text-[7px] tracking-wider select-none">100% NATURAL</p>
                  <p className="text-[10px] font-bold text-white/70 select-none">CAFFEINE FREE</p>
                </div>
                <div className="text-right font-mono text-white/30 text-[9px] select-none">
                  355 ML
                </div>
              </div>
            </div>

            {/* Aluminum Can Bottom Rim Rim */}
            <div className="h-[20px] bg-gradient-to-t from-zinc-300 via-zinc-400 to-zinc-500 border-t border-black/15" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
