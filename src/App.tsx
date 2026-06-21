/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ShoppingBag, Info, Droplet, Sparkles, MapPin, Menu, X, ArrowUpCircle } from "lucide-react";
import { useSmoothScroll } from "./components/SmoothScroll";
import ScrollVideoBackground from "./components/ScrollVideoBackground";
import Sections from "./components/Sections";
import BubbleCursor from "./components/BubbleCursor";
import { Flavor } from "./types";

// Dynamic Recipes specifications list supporting color changes on the can
const FLAVORS_LIST: Flavor[] = [
  {
    id: "original",
    name: "Original Lemon Lime",
    tagline: "Clean. Crisp. Iconic.",
    color: "#00D84A",
    secColor: "#005A32",
    accentColor: "#FFE84A",
    description: "The classic, crisp, caffeine-free formulation that defined global thirst quenching. Balanced with 100% natural, refreshing lemon and lime essences.",
    ingredients: ["Carbonated Purified Water", "Citric Acid", "Natural Lemon Oils", "Natural Lime Essences", "Potassium Citrate"]
  },
  {
    id: "zero",
    name: "Absolute Zero Sugar",
    tagline: "Unbeatable Taste. Zero Compromise.",
    color: "#00ebd0",
    secColor: "#00473d",
    accentColor: "#FFE84A",
    description: "Every single drip of raw citrus refreshment with precisely zero calories and zero sugar. Crisp, ultra-light, and perfect for mindful hydration.",
    ingredients: ["Carbonated Water", "Lemon & Lime Oils", "Aspartame-Free Sweetener", "Potassium Benzoate"]
  },
  {
    id: "cherry",
    name: "Wild Cherry Twist",
    tagline: "Sweet Cherry. Sour Zitrus.",
    color: "#e8003a",
    secColor: "#47000e",
    accentColor: "#00D84A",
    description: "A dark red energetic splash of natural wild black cherries blended seamlessly into our cold, fizzy citrus base. Bold, fruit-forward, and highly carbonated.",
    ingredients: ["High Carbonated Water", "Natural Wild Cherry Essence", "Lime Zest Concentrate", "Citric Acid"]
  },
  {
    id: "orange",
    name: "Tangerine Orange Burst",
    tagline: "Zesty Orange. Sparkling Lime.",
    color: "#ff7b00",
    secColor: "#4a1c00",
    accentColor: "#00D84A",
    description: "An exotic citrus upgrade infused with organic Tangerine and Valencia Blood Orange oils. High-contrast sweet zest for a tropical summer mood escape.",
    ingredients: ["Carbonated Water", "Valencia Blood Orange Peel Extract", "Tangerine Pulp Infusion", "Sorbic Acid"]
  }
];

export default function App() {
  const { scrollProgress, smoothedScrollY, scrollSpeed, scrollToProgress } = useSmoothScroll();
  const [activeFlavor, setActiveFlavor] = useState<Flavor>(FLAVORS_LIST[0]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Enable viewport-wide Keyboard navigation listening (ArrowUp/ArrowDown, PageUp/PageDown, Spacebar)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        window.scrollBy({ top: window.innerHeight * 0.75, behavior: "smooth" });
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        window.scrollBy({ top: -window.innerHeight * 0.75, behavior: "smooth" });
      } else if (e.key === "h" || e.key === "H") {
        // Accessibility shortcut to return home
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filtered search simulated outcomes
  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const query = searchQuery.toLowerCase();
    
    // Find matching flavor
    const matched = FLAVORS_LIST.find(
      (f) => f.name.toLowerCase().includes(query) || f.description.toLowerCase().includes(query)
    );
    if (matched) {
      setActiveFlavor(matched);
      setSearchOpen(false);
      setSearchQuery("");
      // Scroll directly to CTA reveal section to look at flavor details
      scrollToProgress(0.95);
    } else {
      alert(`No custom recipes matching "${searchQuery}" found. Try "Cherry", "Zero", or "Orange"!`);
    }
  };

  return (
    <div className="relative min-h-[600vh] text-white selection:bg-[#00D84A] selection:text-zinc-950">
      
      {/* 1. Immersive Desktop custom cursor bubble particle system (Hidden on touch devices) */}
      <BubbleCursor />

      {/* 2. Audio active context synthesizer warning indicator */}
      <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-electric-green animate-ping" />
        <span className="font-mono text-[9px] text-[#00D84A] uppercase tracking-widest bg-zinc-950/70 backdrop-blur border border-[#00D84A]/30 px-2 py-0.5 rounded shadow">
          Live Carbonation Sound Engine Connected
        </span>
      </div>

      {/* 3. High-Performance fixed canvases / Video Background */}
      <ScrollVideoBackground scrollProgress={scrollProgress} />

      {/* =========================================================
          GLOBAL NAVIGATION (Fixed transparent glassmorphism bar)
          ========================================================= */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl z-40 transition-all duration-300">
        <div className="glass px-6 py-3.5 rounded-full flex items-center justify-between shadow-lg shadow-black/20 border border-white/10">
          
          {/* Brand Logo Link */}
          <div 
            onClick={() => scrollToProgress(0)}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative w-10 h-10 bg-[#00D84A] rounded-full flex items-center justify-center font-display font-bold text-[#005A32] text-xl shadow-md transform group-hover:rotate-12 transition-transform">
              7
            </div>
            <span className="font-display font-bold tracking-tighter text-2xl text-white select-none">UP</span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-10 text-sm font-display font-medium tracking-widest text-[#DDE7E8]">
            <button 
              onClick={() => scrollToProgress(0.26)} 
              className="hover:text-[#FFE84A] cursor-pointer transition-colors uppercase relative select-none"
            >
              FLAVORS
            </button>
            <button 
              onClick={() => scrollToProgress(0.71)} 
              className="hover:text-[#FFE84A] cursor-pointer transition-colors uppercase relative select-none"
            >
              STORY
            </button>
            <button 
              onClick={() => scrollToProgress(0.92)} 
              className="bg-[#00D84A] text-[#005A32] px-6 py-1.5 rounded-full font-bold hover:bg-[#FFE84A] hover:scale-105 active:scale-95 transition-all uppercase text-[12px] tracking-widest font-display cursor-pointer"
            >
              BUY NOW
            </button>
          </div>

          {/* Right Part: Search/Actions */}
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setSearchOpen(true)}
              className="p-2 text-white/70 hover:text-[#00D84A] cursor-pointer rounded-full hover:bg-white/5 transition-all select-none"
              aria-label="Search recipes"
            >
              <Search className="w-5 h-5" />
            </button>
            
            {/* Mobile hamburger icon */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#DDE7E8] hover:text-[#00D84A] md:hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer menu backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-y-0 right-0 w-4/5 max-w-sm z-50 bg-zinc-950/95 backdrop-blur-xl border-l border-white/5 p-8 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-8">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <span className="font-sora font-semibold text-lg text-white">Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 text-zinc-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-6 text-sm font-mono tracking-widest text-zinc-300">
                <button
                  onClick={() => { scrollToProgress(0.26); setMobileMenuOpen(false); }}
                  className="text-left py-2 hover:text-[#00D84A] uppercase border-b border-white/5"
                >
                  Flavors
                </button>
                <button
                  onClick={() => { scrollToProgress(0.71); setMobileMenuOpen(false); }}
                  className="text-left py-2 hover:text-[#00D84A] uppercase border-b border-white/5"
                >
                  Story
                </button>
                <button
                  onClick={() => { scrollToProgress(0.92); setMobileMenuOpen(false); }}
                  className="text-left py-2 text-electric-green hover:text-[#FFE84A] uppercase border-b border-white/5"
                >
                  Buy Now
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-white/5 pt-6 text-zinc-500 font-mono text-[9px] uppercase tracking-widest">
              <span>© 7up Refresh Corp Inc.</span>
              <span>Procedural WebGL Simulation 2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          DYNAMIC VERTICAL PROGRESS TRACK (Floating Carbonation Bubble)
          ========================================================= */}
      <div className="fixed right-6 md:right-10 top-1/2 transform -translate-y-1/2 z-35 flex flex-col items-center gap-3 select-none">
        <span className="font-mono text-[9px] text-[#00D84A] tracking-wider vertical-text origin-center select-none uppercase rotate-90 my-4">
          FRESH INDEX
        </span>
        
        {/* Track bubble frame */}
        <div className="relative w-[3px] h-44 bg-white/10 rounded-full flex flex-col items-center justify-end">
          {/* Slider filled background */}
          <div 
            className="absolute bottom-0 w-full bg-[#00D84A] rounded-full transition-all duration-100"
            style={{ height: `${scrollProgress * 100}%` }}
          />

          {/* Interactive carbonation sphere representing progress indicator */}
          <div 
            className="absolute rounded-full border border-white/75 bg-radial-at-t from-white to-[#00D84A] flex items-center justify-center cursor-pointer shadow-[0_0_12px_#00D84A]"
            style={{ 
              bottom: `calc(${scrollProgress * 100}% - 7px)`,
              width: "15px",
              height: "15px",
            }}
            title={`Scroll progress: ${Math.round(scrollProgress * 100)}%`}
          >
            {/* Tiny shine dot inside the active carbon sphere indicator */}
            <div className="w-1.5 h-1.5 bg-white rounded-full opacity-80 absolute top-0.5 left-0.5" />
          </div>
        </div>

        {/* Numeric value indicator */}
        <span className="font-mono text-[10px] text-zinc-400 mt-2 select-none">
          {Math.round(scrollProgress * 100)}%
        </span>
      </div>

      {/* =========================================================
          SEARCH DIALOG OVERLAY (Glassmorphic)
          ========================================================= */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-lg glassmorphism-green p-8 rounded-[35px] border border-[#00D84A]/30 relative shadow-2xl"
            >
              <button 
                onClick={() => setSearchOpen(false)}
                className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-white cursor-pointer transition-colors"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-display font-bold text-xl uppercase mb-1 flex items-center gap-2">
                <Search className="w-5 h-5 text-electric-green" />
                <span>Search Formula</span>
              </h3>
              <p className="text-xs text-zinc-400 font-light mb-6">
                Type in cherry, orange, zero, or classic sugar metrics to discover corresponding recipes.
              </p>

              <form onSubmit={handleSearchSubmit} className="flex gap-2.5">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cherry Spark, Zero, Tangerine..."
                  autoFocus
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-electric-green focus:ring-1 focus:ring-electric-green text-white"
                />
                <button
                  type="submit"
                  className="bg-electric-green text-zinc-900 font-mono text-xs uppercase font-extrabold px-5 py-3 rounded-xl hover:bg-lemon-yellow transition-all cursor-pointer"
                >
                  Go
                </button>
              </form>

              {/* Suggestions */}
              <div className="mt-5 pt-4 border-t border-white/5">
                <span className="text-[10px] font-mono text-zinc-500 uppercase">SUGGESTIONS</span>
                <div className="flex gap-1.5 flex-wrap mt-2">
                  {["Zero Sugar", "Wild Cherry", "Tangerine"].map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => {
                        setSearchQuery(sug);
                      }}
                      className="text-[9.5px] font-mono text-zinc-300 bg-white/5 px-2.5 py-1 rounded-lg hover:border-white/10 transition-colors"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          SECTIONS RENDER
          ========================================================= */}
      <Sections
        scrollProgress={scrollProgress}
        activeFlavor={activeFlavor}
        onSelectFlavor={setActiveFlavor}
        flavorsList={FLAVORS_LIST}
      />

    </div>
  );
}
