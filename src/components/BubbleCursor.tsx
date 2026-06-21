/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";

interface TailBubble {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speedY: number;
  speedX: number;
}

export default function BubbleCursor() {
  const [isMobile, setIsMobile] = useState(true);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [tailParticles, setTailParticles] = useState<TailBubble[]>([]);

  const cursorRef = useRef<{ x: number; y: number }>({ x: -100, y: -100 });
  const currentPosRef = useRef<{ x: number; y: number }>({ x: -100, y: -100 });
  const lastMousePos = useRef<{ x: number; y: number }>({ x: -100, y: -100 });
  const lastTime = useRef<number>(0);

  useEffect(() => {
    // Check if device supports fine point cursor standard
    const checkViewportAndTouch = () => {
      const matchTouch = window.matchMedia("(pointer: coarse)").matches;
      const matchAgent = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      setIsMobile(matchTouch || matchAgent);
    };

    checkViewportAndTouch();
    window.addEventListener("resize", checkViewportAndTouch);

    return () => {
      window.removeEventListener("resize", checkViewportAndTouch);
    };
  }, []);

  useEffect(() => {
    if (isMobile) return;

    // Direct cursor tracking
    const handleMouseMove = (e: MouseEvent) => {
      cursorRef.current = { x: e.clientX, y: e.clientY };

      // Calculate speed-based particle spawning
      const now = performance.now();
      const dt = now - lastTime.current;
      if (dt > 16) {
        const dx = e.clientX - lastMousePos.current.x;
        const dy = e.clientY - lastMousePos.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Spawn interactive speed bubbles if moved quickly
        if (dist > 8) {
          const spawnCount = Math.min(3, Math.floor(dist / 22) + 1);
          for (let k = 0; k < spawnCount; k++) {
            const particleId = Math.random() * 10000000;
            const newParticle: TailBubble = {
              id: particleId,
              x: e.clientX + (Math.random() - 0.5) * 12,
              y: e.clientY + (Math.random() - 0.5) * 12,
              size: 2 + Math.random() * 5.5,
              opacity: 0.85,
              speedY: -0.6 - Math.random() * 1.5,
              speedX: (Math.random() - 0.5) * 0.9,
            };
            setTailParticles((prev) => [...prev.slice(-35), newParticle]);
          }
        }
        lastMousePos.current = { x: e.clientX, y: e.clientY };
        lastTime.current = now;
      }
    };

    // Toggle expansion when hovering interactive nodes
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") ||
          target.closest("a") ||
          target.closest("[role='button']") ||
          target.classList.contains("clickable"))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    // Disable native cursor
    document.documentElement.style.cursor = "none";

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.style.cursor = "auto";
    };
  }, [isMobile]);

  // Framer-like animation frame interpolation loop for ultra-slick lag-free tracking
  useEffect(() => {
    if (isMobile) return;

    let animFrame: number;
    const updateCursor = () => {
      const dx = cursorRef.current.x - currentPosRef.current.x;
      const dy = cursorRef.current.y - currentPosRef.current.y;

      // Elastic physics spring interpolation
      currentPosRef.current.x += dx * 0.15;
      currentPosRef.current.y += dy * 0.15;

      setMousePos({ x: currentPosRef.current.x, y: currentPosRef.current.y });

      // Simulate rising buoyant vertical drift for Tail Particles
      setTailParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            y: p.y + p.speedY,
            x: p.x + p.speedX,
            opacity: p.opacity - 0.02,
          }))
          .filter((p) => p.opacity > 0)
      );

      animFrame = requestAnimationFrame(updateCursor);
    };

    animFrame = requestAnimationFrame(updateCursor);
    return () => cancelAnimationFrame(animFrame);
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-50 select-none">
      {/* 1. Main Cursor Glass Bubble */}
      <div
        className="absolute rounded-full border border-white/20 shadow-[0_5px_15px_rgba(255,255,255,0.06)] flex items-center justify-center transition-all duration-300"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          width: isHovered ? "42px" : "18px",
          height: isHovered ? "42px" : "18px",
          transform: "translate(-50%, -50%)",
          background: isHovered
            ? "rgba(0, 216, 74, 0.15)"
            : "rgba(255, 255, 255, 0.06)",
          backdropFilter: "blur(2.5px)",
          WebkitBackdropFilter: "blur(2.5px)",
          boxShadow: isHovered
            ? "0 0 16px rgba(0, 216, 74, 0.4)"
            : "0 0 8px rgba(255, 255, 255, 0.2)",
        }}
      >
        {/* Inner Glint reflection spot */}
        <div
          className="absolute rounded-full bg-white/70"
          style={{
            top: "22%",
            left: "22%",
            width: isHovered ? "10px" : "4px",
            height: isHovered ? "10px" : "4px",
          }}
        />
        {/* Secondary ring inside cursor */}
        {isHovered && (
          <div className="w-[85%] h-[85%] rounded-full border border-[#FFE84A]/35 animate-ping absolute" />
        )}
      </div>

      {/* 2. Rising Bubble Tail Particles trailing the cursor */}
      {tailParticles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full border border-white/25 bg-gradient-to-tr from-white/10 to-transparent"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            transform: "translate(-50%, -50%)",
            boxShadow: `0 0 4px rgba(255, 255, 255, ${p.opacity * 0.4})`,
          }}
        >
          {/* Micro shine reflection */}
          <div className="w-[30%] h-[30%] bg-white/60 rounded-full left-[20%] top-[20%] absolute" />
        </div>
      ))}
    </div>
  );
}
