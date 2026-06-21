/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useTransform, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { ArrowLeftRight, CheckCircle2, ShoppingBag, MapPin, Sparkles, RefreshCw } from "lucide-react";
import { Flavor } from "../types";

interface SectionsProps {
  scrollProgress: number;
  activeFlavor: Flavor;
  onSelectFlavor: (flavor: Flavor) => void;
  flavorsList: Flavor[];
}

export default function Sections({
  scrollProgress,
  activeFlavor,
  onSelectFlavor,
  flavorsList
}: SectionsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Setup parallax depth triggers for cards in Scene 3 (Citrus Tunnel)
  // Maps scroll progress 0.25 -> 0.50 with customized offsets
  const { scrollYProgress } = useScroll();

  const card1Y = useTransform(scrollYProgress, [0.25, 0.48], ["150px", "-50px"]);
  const card2Y = useTransform(scrollYProgress, [0.25, 0.48], ["230px", "-120px"]);
  const card3Y = useTransform(scrollYProgress, [0.25, 0.48], ["120px", "-20px"]);

  // Pour scene callouts animations
  const pourTextX_1 = useTransform(scrollYProgress, [0.50, 0.56, 0.64, 0.70], ["-200px", "0px", "0px", "-200px"]);
  const pourTextX_2 = useTransform(scrollYProgress, [0.50, 0.58, 0.64, 0.70], ["-200px", "0px", "0px", "-200px"]);
  const pourTextX_3 = useTransform(scrollYProgress, [0.50, 0.60, 0.64, 0.70], ["-200px", "0px", "0px", "-200px"]);

  return (
    <div ref={containerRef} className="relative z-20 w-full">
      {/* =========================================================
          SCENE 1: HERO CONTAINER (0% - 15%)
          ========================================================= */}
      <section className="h-[100vh] w-full flex flex-col justify-between items-center px-6 lg:px-12 py-[12vh] relative">
        <div className="absolute inset-0 bg-radial-at-t from-[#00D84A]/10 via-transparent to-transparent pointer-events-none" />
        
        {/* Top Header Label - subtle indicator */}
        <div className="w-full flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="flex items-center gap-2 px-3.5 py-1 bg-[#00D84A]/10 border border-[#00D84A]/30 rounded-full"
          >
            <Sparkles className="w-3.5 h-3.5 text-electric-green animate-pulse" />
            <span className="font-mono text-[9px] uppercase text-[#00D84A] tracking-[0.4em]">
              Scene 01 / Hero
            </span>
          </motion.div>
        </div>

        {/* Hero Main layout row - split-screen feel but keeps center empty for GlassCan */}
        <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col lg:flex-row items-center justify-between gap-8 z-10">
          
          {/* Left Column: Heading and description */}
          <div className="w-full lg:w-1/3 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                className="font-display font-extrabold text-6xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter select-none text-white uppercase"
              >
                OPEN <br />
                <span className="text-[#FFE84A] drop-shadow-[0_0_30px_rgba(255,232,74,0.15)] bg-clip-text">
                  REFRESH
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.5 }}
                className="font-sans text-sm md:text-base text-ice-silver/80 leading-relaxed max-w-sm font-light"
              >
                Every scroll unlocks another layer of crisp, lemon-lime coolness. Take control of physical carbonation.
              </motion.p>
            </div>

            {/* Micro Interaction Indicator */}
            <div className="flex items-center gap-4 mt-2">
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
              <span className="font-display text-[11px] tracking-widest uppercase text-[#DDE7E8]/60">
                SCROLL TO EXPLORE
              </span>
            </div>
          </div>

          {/* Center Column: Intentionally empty to let GlassCan model stand out in the center */}
          <div className="hidden lg:block lg:w-1/3 h-4" />

          {/* Right Column: Scene Teaser / Vertical Cards from Immersive Theme */}
          <div className="w-full lg:w-1/3 flex flex-col items-center lg:items-end gap-6">
            
            {/* The Citrus Tunnel Teaser card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="glass max-w-xs p-6 rounded-3xl space-y-4 text-left hidden lg:block hover:scale-[1.02] transition-all duration-300 shadow-2xl border border-white/10"
            >
              <div className="w-10 h-1 bg-[#00D84A] rounded-full"></div>
              <h3 className="font-display font-bold text-lg text-white leading-tight">The Citrus Tunnel</h3>
              <p className="text-xs text-[#DDE7E8]/60 leading-relaxed">
                Experience the explosion of carbonated lime ribbons in Scene 03.
              </p>
              <div className="flex -space-x-1.5 pt-1">
                <div className="w-7 h-7 rounded-full border-2 border-[#005A32] bg-[#FFE84A] shadow flex items-center justify-center text-[7.5px] font-mono text-[#005A32] font-black">7</div>
                <div className="w-7 h-7 rounded-full border-2 border-[#005A32] bg-[#00D84A] shadow flex items-center justify-center text-[7.5px] font-mono text-[#005A32] font-black">U</div>
                <div className="w-7 h-7 rounded-full border-2 border-[#005A32] bg-[#001a0f] border-white/10 shadow flex items-center justify-center text-[7.5px] font-mono text-white/50">P</div>
              </div>
            </motion.div>

            {/* Refresh Level Indicator Bar */}
            <div className="flex items-center gap-5 text-left mt-2">
              <div className="flex flex-col gap-1 items-end">
                <span className="text-[10px] tracking-widest uppercase text-[#DDE7E8]/50">Refresh Level</span>
                <span className="text-3xl font-display font-medium text-[#00D84A]">84%</span>
              </div>
              <div className="w-[2px] h-20 bg-white/10 relative">
                <div className="absolute top-0 w-full h-[84%] bg-[#00D84A] shadow-[0_0_10px_#00D84A]"></div>
                <div className="absolute bottom-[16%] -left-1 w-3.5 h-3.5 bg-[#00D84A] rounded-full electric-glow"></div>
              </div>
            </div>

          </div>

        </div>

        {/* Floating Temp badge from Immersive Design Theme */}
        <div className="absolute bottom-12 left-12 w-28 h-28 glass rounded-[24px] p-4 hidden xl:flex flex-col justify-end select-none transition-transform pointer-events-none hover:scale-105 duration-300">
          <span className="text-[9px] text-[#00D84A] font-bold tracking-widest font-mono">TEMP</span>
          <span className="text-2xl font-display font-bold text-white">2.5°C</span>
        </div>

        {/* Bottom indicator for smaller screens */}
        <div className="w-full flex justify-center lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ repeat: Infinity, duration: 2.2, repeatType: "reverse" }}
            className="flex flex-col items-center gap-1 select-none"
          >
            <span className="font-mono text-[9px] tracking-widest text-[#00D84A] uppercase">
              Scroll to explore
            </span>
            <div className="w-[1.5px] h-6 bg-gradient-to-b from-[#00D84A] to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          SCENE 2: CAN OPENING (15% - 25%)
          ========================================================= */}
      <section className="h-[100vh] w-full flex items-center justify-start px-6 md:px-16 container mx-auto relative">
        <div className="max-w-xl text-left z-10 flex flex-col gap-4">
          <div className="w-12 h-[1px] bg-[#FFE84A]" />
          <span className="font-mono text-xs text-[#FFE84A] uppercase tracking-widest bg-[#FFE84A]/5 px-2.5 py-1 rounded w-max">
            SCENE 02 / DECOMPRESSION
          </span>
          <h2 className="font-sora text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase leading-none select-none tracking-tight">
            POP THE <br />
            <span className="text-electric-green">FRESHNESS</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-ice-silver/80 leading-relaxed font-light">
            Hear it before you feel it. Popping the aluminum launches a micro-explosion of chilled 7UP gas, squeezing natural lemon and lime rings right into the open space.
          </p>
          <div className="flex items-center gap-3 text-[11px] font-mono text-[#00D84A]">
            <CheckCircle2 className="w-4 h-4 text-electric-green" />
            <span>SYNCHRONIZED AUDITORY FEEDBACK ACTIVE</span>
          </div>
        </div>
      </section>

      {/* =========================================================
          SCENE 3: CITRUS TUNNEL (25% - 50%)
          ========================================================= */}
      <section className="min-h-[140vh] w-full flex flex-col justify-center py-20 px-6 container mx-auto relative">
        <div className="max-w-3xl mb-14 text-left z-10 flex flex-col gap-3">
          <span className="font-mono text-xs text-[#00D84A] uppercase tracking-[0.3em]">
            SCENE 03 / MACRO EXPLORATION
          </span>
          <h2 className="font-sora text-4xl md:text-6xl font-extrabold uppercase leading-none tracking-tighter">
            THE CITRUS <br />
            <span className="text-lemon-yellow">TUNNEL</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-[#DDE7E8]/80 max-w-md">
            Dive into floating carbonation, lime wedges, ice crystals, and organic liquid ribbons moving through space.
          </p>
        </div>

        {/* 3 Parallax floating cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full z-10 py-10">
          <motion.div
            style={{ y: card1Y }}
            className="glassmorphism-green p-7 md:p-9 rounded-[30px] flex flex-col justify-between h-[280px] md:h-[320px] shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#FFE84A]/5 rounded-full filter blur-xl group-hover:scale-125 transition-transform" />
            <span className="font-mono text-3xl font-black text-white/10 select-none">01</span>
            <div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2 uppercase">
                Naturally Yellow
              </h3>
              <p className="font-sans text-xs md:text-sm text-[#DDE7E8]/70 leading-relaxed font-light">
                Extracted from the outer skin of perfectly ripe summer lemon groves. Vibrant, tart, and acidic.
              </p>
            </div>
            <div className="w-full h-1 bg-[#FFE84A]/30 rounded-full" />
          </motion.div>

          <motion.div
            style={{ y: card2Y }}
            className="glassmorphism p-7 md:p-9 rounded-[30px] flex flex-col justify-between h-[280px] md:h-[320px] shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#00D84A]/5 rounded-full filter blur-xl group-hover:scale-125 transition-transform" />
            <span className="font-mono text-3xl font-black text-white/10 select-none">02</span>
            <div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#00D84A] mb-2 uppercase">
                Zesty Lime
              </h3>
              <p className="font-sans text-xs md:text-sm text-[#DDE7E8]/70 leading-relaxed font-light">
                Crisp winter lime squeezing intense citrus essential oils for a completely clean, pristine trailing finish.
              </p>
            </div>
            <div className="w-full h-1 bg-[#00D84A]/30 rounded-full" />
          </motion.div>

          <motion.div
            style={{ y: card3Y }}
            className="glassmorphism-green p-7 md:p-9 rounded-[30px] flex flex-col justify-between h-[280px] md:h-[320px] shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full filter blur-xl group-hover:scale-125 transition-transform" />
            <span className="font-mono text-3xl font-black text-white/10 select-none">03</span>
            <div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2 uppercase">
                Sparkling Fizzes
              </h3>
              <p className="font-sans text-xs md:text-sm text-[#DDE7E8]/70 leading-relaxed font-light">
                Light, air-whipped carbonation bubbles that physically pop on the palate for direct refreshment.
              </p>
            </div>
            <div className="w-full h-1 bg-white/30 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          SCENE 4: THE POUR (50% - 70%)
          ========================================================= */}
      <section className="h-[100vh] w-full flex items-center justify-start px-6 md:px-16 container mx-auto relative">
        <div className="max-w-xl text-left z-10 flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-[1px] bg-electric-green" />
            <span className="font-mono text-xs text-[#00D84A] uppercase tracking-widest">
              SCENE 04 / ACTIVE FILL
            </span>
          </div>
          
          <h2 className="font-sora text-4xl md:text-6xl font-extrabold uppercase leading-none tracking-tight">
            THE CHILLED <br />
            <span className="text-lemon-yellow">POURING STREAM</span>
          </h2>

          <div className="flex flex-col gap-4 mt-2">
            <motion.div
              style={{ x: pourTextX_1 }}
              className="flex items-start gap-3 bg-white/5 backdrop-blur border border-white/10 p-3.5 rounded-2xl"
            >
              <div className="w-6 h-6 rounded-full bg-electric-green/20 border border-electric-green/45 flex items-center justify-center text-xs text-electric-green font-mono font-bold shrink-0">
                L
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white uppercase leading-none mb-1">Crisp Soda Taste</h4>
                <p className="font-sans text-xs text-[#DDE7E8]/70 leading-tight">Light, non-filling sugar profile for total mouthfeel relief.</p>
              </div>
            </motion.div>

            <motion.div
              style={{ x: pourTextX_2 }}
              className="flex items-start gap-3 bg-white/5 backdrop-blur border border-white/10 p-3.5 rounded-2xl"
            >
              <div className="w-6 h-6 rounded-full bg-lemon-yellow/20 border border-lemon-yellow/45 flex items-center justify-center text-xs text-lemon-yellow font-mono font-bold shrink-0">
                C
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white uppercase leading-none mb-1">Natural Citrus Flavor</h4>
                <p className="font-sans text-xs text-[#DDE7E8]/70 leading-tight">Authentic lime-lemon distillation with zero coloring agents.</p>
              </div>
            </motion.div>

            <motion.div
              style={{ x: pourTextX_3 }}
              className="flex items-start gap-3 bg-white/5 backdrop-blur border border-white/10 p-3.5 rounded-2xl"
            >
              <div className="w-6 h-6 rounded-full bg-white/15 border border-white/40 flex items-center justify-center text-xs text-white font-mono font-bold shrink-0">
                I
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white uppercase leading-none mb-1">Instantly Refreshing</h4>
                <p className="font-sans text-xs text-[#DDE7E8]/70 leading-tight">Quenches thirst quickly by lifting your underlying mood levels.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SCENE 5: REFRESH THE WORLD (70% - 90%)
          ========================================================= */}
      <section className="h-[100vh] w-full flex items-center justify-center text-center px-6 relative">
        <div className="absolute inset-0 bg-[#00D84A]/3 filter blur-3xl rounded-full" />
        <div className="max-w-2xl z-10 flex flex-col items-center gap-4">
          <span className="font-mono text-xs text-electric-green uppercase tracking-[0.4em] bg-[#00D84A]/10 px-3 py-1 rounded-full border border-[#00D84A]/20">
            SCENE 05 / SURREAL ESCAPE
          </span>
          <h2 className="font-sora text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            REFRESH THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lemon-yellow to-[#00D84A]">
              ENTIRE WORLD
            </span>
          </h2>
          <p className="font-display text-sm md:text-base text-ice-silver/80 font-light leading-relaxed">
            Transition into a sparkling sensory landscape. Where emerald green auroras reflect off carbonated rivers, restoring natural energy fields to your thoughts.
          </p>
        </div>
      </section>

      {/* =========================================================
          SCENE 6: FINAL PRODUCT REVEAL & CHECKOUT (90% - 100%)
          ========================================================= */}
      <section className="min-h-[140vh] w-full flex flex-col justify-start md:justify-center items-center px-6 py-20 relative">
        <div className="absolute inset-0 bg-radial-at-b from-[#00D84A]/15 via-transparent to-transparent pointer-events-none" />
        
        {/* Header container */}
        <div className="text-center max-w-xl z-20 mb-[16vh] md:mb-[18vh] flex flex-col items-center gap-3">
          <span className="font-mono text-xs text-[#FFE84A] uppercase tracking-[0.25em] bg-white/5 px-2.5 py-1 rounded">
            THE FINAL LOCKUP
          </span>
          <h2 className="font-sora text-5xl md:text-7xl font-extrabold uppercase text-white tracking-tighter leading-none select-none">
            STAY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-green to-lemon-yellow">
              FRESH
            </span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-ice-silver/70 max-w-sm font-light mt-1">
            Pick your formula, secure your localized pack, and refresh completely.
          </p>
        </div>

        {/* Dynamic Interactive checkout bento board */}
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 z-20">
          
          {/* Left panel: Active flavor customization */}
          <div className="glassmorphism p-6 md:p-8 rounded-[35px] flex flex-col justify-between gap-6 shadow-xl relative overflow-hidden group border border-white/10">
            <div className="absolute -top-10 -left-10 w-36 h-36 rounded-full bg-gradient-to-br from-white/5 to-[#00D84A]/10 filter blur-2xl group-hover:scale-110 transition-transform" />
            
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-widest text-[#DDE7E8]/60 uppercase">
                COOPERATIVE MIXER
              </span>
              <div className="flex items-center gap-2 text-[10px] font-mono text-electric-green">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>FLAVOR SELECTOR DETECTED</span>
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold uppercase text-white mb-1">
                Customize Recipe
              </h3>
              <p className="font-sans text-[11px] md:text-xs text-[#DDE7E8]/70 leading-normal">
                Choose any premium formula to modify your aesthetic can and taste profiles.
              </p>
            </div>

            {/* Selector Grid */}
            <div className="grid grid-cols-2 gap-2 my-4">
              {flavorsList.map((f) => {
                const isActive = f.id === activeFlavor.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => onSelectFlavor(f)}
                    className={`flex flex-col items-start gap-1 p-3.5 rounded-2xl cursor-pointer text-left transition-all ${
                      isActive
                        ? "bg-gradient-to-br from-[#005A32] to-[#002e17] border-2 border-electric-green text-white shadow-lg shadow-black/30"
                        : "bg-white/5 border border-white/5 text-white/70 hover:bg-white/10 hover:border-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 justify-between w-full">
                      <span className="font-display font-extrabold text-[13px] tracking-tight">{f.name}</span>
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: f.color }}
                      />
                    </div>
                    <span className="text-[9px] font-mono opacity-80 uppercase leading-none tracking-wider">
                      {f.id === "original" ? "CAFFEINE FREE" : "ZERO CALORIE"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected recipe details */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
              <span className="text-[10px] font-mono tracking-wider opacity-60">ACTIVE SPECIFICATION</span>
              <h4 className="font-display font-semibold text-[#FFE84A] text-sm mt-0.5">{activeFlavor.tagline}</h4>
              <p className="font-sans text-[11px] text-[#DDE7E8]/70 mt-1 leading-snug">{activeFlavor.description}</p>
              
              {/* Ingredients tag list */}
              <div className="flex gap-1.5 flex-wrap mt-3">
                {activeFlavor.ingredients.map((ingr, idx) => (
                  <span key={idx} className="bg-white/5 px-2 py-0.5 rounded text-[8px] font-mono opacity-70">
                    {ingr}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel: Buying Card */}
          <div className="glassmorphism-green p-6 md:p-8 rounded-[35px] flex flex-col justify-between gap-6 shadow-xl relative border border-[#00D84A]/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFE84A]/5 rounded-full filter blur-3xl pointer-events-none" />
            
            <div className="flex justify-between items-center">
              <span className="font-mono text-[10px] text-electric-green tracking-wider uppercase">
                DELIVERY ORDER
              </span>
              <div className="flex items-center gap-1 px-2.5 py-0.5 bg-electric-green/10 text-electric-green border border-electric-green/30 rounded-full font-mono text-[9px]">
                <span>IN STOCK</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-zinc-400">7UP LIMITED CAMPAIGN PACK</div>
              <h3 className="font-sora text-3xl md:text-4xl font-extrabold text-white mt-0.5 leading-none">
                PREMIUM 8-PACK
              </h3>
              
              <div className="flex items-baseline gap-2 mt-3.5">
                <span className="font-display font-black text-4xl text-white">$14.99</span>
                <span className="font-mono text-[10px] text-zinc-400 line-through">$18.99</span>
                <span className="font-mono text-[10px] text-electric-green ml-1 bg-electric-green/10 px-2 py-0.5 rounded">SAVE 21%</span>
              </div>
            </div>

            {/* Buying inclusions */}
            <div className="flex flex-col gap-2.5 my-1 text-xs text-[#DDE7E8]/90">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-electric-green shrink-0" />
                <span>8 Sleek 355ml chilled collection cans</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-electric-green shrink-0" />
                <span>Direct home shipping (Carbon Neutral)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-electric-green shrink-0" />
                <span>Custom cooling envelope insulation box</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-2 mt-2">
              <button
                onClick={() => alert(`Redirecting to payment for: 7UP Premium 8-Pack (${activeFlavor.name} Formula). Price: $14.99.`)}
                className="w-full bg-[#00D84A] text-zinc-950 font-display font-extrabold py-3.5 px-6 rounded-2xl cursor-pointer hover:bg-[#FFE84A] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 shadow-lg shadow-[#00D84A]/25"
              >
                <ShoppingBag className="w-4.5 h-4.5 text-zinc-950" />
                <span className="uppercase text-xs tracking-wider">Buy Now</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => alert("Explore All retail editions: 2L Bottles, 12-Pack, Minis, Custom Dispenser cases.")}
                  className="bg-white/5 text-white font-mono text-[10px] uppercase tracking-wider py-3 px-3 rounded-xl cursor-pointer hover:bg-white/10 border border-white/5 select-none"
                >
                  Explore Flavors
                </button>
                <button
                  onClick={() => alert("Searching nearby retail branches: target, Costco, Walmart, Whole Foods...")}
                  className="bg-white/5 text-white/90 font-mono text-[10px] uppercase tracking-wider py-3 px-3 rounded-xl cursor-pointer hover:bg-white/10 border border-white/5 flex items-center justify-center gap-1.5 select-none"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#00D84A]" />
                  <span>Find Stores</span>
                </button>
              </div>
            </div>
            
          </div>
        </div>

        {/* Footer Bar */}
        <footer className="w-full max-w-5xl mx-auto border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 z-20 select-none text-zinc-400 font-display text-[10px] tracking-[0.25em] uppercase pb-8">
          <div className="flex gap-8 opacity-65 font-semibold text-xs tracking-wider">
            <span className="hover:text-electric-green transition-colors cursor-pointer">TWITTER / X</span>
            <span className="hover:text-electric-green transition-colors cursor-pointer">INSTAGRAM</span>
            <span className="hover:text-lemon-yellow transition-colors cursor-pointer">YOUTUBE</span>
          </div>
          <div className="flex items-center gap-2 opacity-65 font-semibold text-xs tracking-wider">
            <span>EST. 1929</span>
            <div className="h-[1px] w-12 bg-white/20"></div>
            <span className="text-[#00D84A]">V.4.2 REFRESH</span>
          </div>
        </footer>
      </section>
    </div>
  );
}
