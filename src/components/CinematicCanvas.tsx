/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { Particle } from "../types";

interface CinematicCanvasProps {
  scrollProgress: number;
  scrollSpeed: number;
}

interface CanvasCitrus {
  x: number;
  y: number;
  z: number; // depth scale (0.5 to 2.5)
  rotation: number;
  rotationSpeed: number;
  type: "lemon" | "lime" | "ice";
  size: number;
  amplitude: number;
  frequency: number;
  phase: number;
}

export default function CinematicCanvas({ scrollProgress, scrollSpeed }: CinematicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const particles = useRef<Particle[]>([]);
  const citrusItems = useRef<CanvasCitrus[]>([]);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const targetMousePos = useRef({ x: -1000, y: -1000 });
  
  // Track hover coordinate inside the frame
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      targetMousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      targetMousePos.current = { x: -1000, y: -1000 };
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Initialize and scale Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set high-DPI scaling
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize Citrus slices & Ice slices
    const items: CanvasCitrus[] = [];
    const types: ("lemon" | "lime" | "ice")[] = ["lemon", "lime", "ice"];
    
    for (let i = 0; i < 22; i++) {
      items.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight * 5, // stretch across scroll range
        z: 0.4 + Math.random() * 1.6, // depth layer
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.015,
        type: types[i % 3],
        size: 35 + Math.random() * 45,
        amplitude: 15 + Math.random() * 35,
        frequency: 0.001 + Math.random() * 0.002,
        phase: Math.random() * Math.PI * 2,
      });
    }
    citrusItems.current = items;

    // Generate initial carbonation bubbles
    const bubbleArray: Particle[] = [];
    for (let i = 0; i < 110; i++) {
      bubbleArray.push(createBubble(true));
    }
    particles.current = bubbleArray;

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  // Helper to spawn a single customized carbonation bubble
  const createBubble = (randomY = false): Particle => {
    const isLime = Math.random() > 0.4;
    return {
      id: Math.random() * 1000000,
      x: Math.random() * window.innerWidth,
      y: randomY ? Math.random() * window.innerHeight : window.innerHeight + 20,
      size: 1.5 + Math.random() * 6.5,
      speedY: -(0.8 + Math.random() * 2.2),
      speedX: (Math.random() - 0.5) * 0.6,
      color: isLime ? "#00D84A" : "#FFE84A",
      opacity: 0.3 + Math.random() * 0.65,
      wobbleSpeed: 0.02 + Math.random() * 0.04,
      wobbleRange: 0.5 + Math.random() * 2.5,
    };
  };

  // Canvas render animation loop
  useEffect(() => {
    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;
    
    const drawLoop = () => {
      time += 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Mouse smoothing interpolation
      mousePos.current.x += (targetMousePos.current.x - mousePos.current.x) * 0.08;
      mousePos.current.y += (targetMousePos.current.y - mousePos.current.y) * 0.08;

      // 1. Dynamic Background color gradients matching scrollProgress milestones
      let bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      
      if (scrollProgress <= 0.15) {
        // Scene 1: Dark and moody electric green
        const r = scrollProgress / 0.15;
        bgGrad.addColorStop(0, "#000803");
        bgGrad.addColorStop(0.5, "#001c0a");
        bgGrad.addColorStop(1, `#000a04`);
      } else if (scrollProgress <= 0.35) {
        // Scene 2 & 3: Extreme citrus yellow & green tunnel
        const r = (scrollProgress - 0.15) / 0.20;
        bgGrad.addColorStop(0, lerpColor("#000803", "#002812", r));
        bgGrad.addColorStop(0.5, lerpColor("#001c0a", "#004721", r));
        bgGrad.addColorStop(1, lerpColor("#000a04", "#0a1906", r));
      } else if (scrollProgress <= 0.65) {
        // Scene 4: The liquid pour - bright fizzes
        const r = (scrollProgress - 0.35) / 0.30;
        bgGrad.addColorStop(0, lerpColor("#002812", "#003e1e", r));
        bgGrad.addColorStop(0.5, lerpColor("#004721", "#05622a", r));
        bgGrad.addColorStop(1, lerpColor("#0a1906", "#042211", r));
      } else if (scrollProgress <= 0.85) {
        // Scene 5: Surreal glowing Aurora sky transition
        const r = (scrollProgress - 0.65) / 0.20;
        bgGrad.addColorStop(0, lerpColor("#003e1e", "#031c15", r));
        bgGrad.addColorStop(0.5, lerpColor("#05622a", "#08473a", r));
        bgGrad.addColorStop(1, lerpColor("#042211", "#02120e", r));
      } else {
        // Scene 6: Frosty deep slate green backdrop
        const r = (scrollProgress - 0.85) / 0.15;
        bgGrad.addColorStop(0, lerpColor("#031c15", "#010e08", r));
        bgGrad.addColorStop(0.5, lerpColor("#08473a", "#011D12", r));
        bgGrad.addColorStop(1, lerpColor("#02120e", "#000603", r));
      }

      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Render Surreal Aurora Waves during Scene 5 (scrollProgress 0.65 to 0.90)
      if (scrollProgress >= 0.55 && scrollProgress <= 0.95) {
        const auroraAlpha = scrollProgress < 0.70 
          ? (scrollProgress - 0.55) / 0.15 
          : scrollProgress > 0.85 
            ? (0.95 - scrollProgress) / 0.10 
            : 1;

        ctx.save();
        ctx.globalCompositeOperation = "screen";
        
        // Render 3 flowing ribbon waves representing green northerly lights
        for (let wave = 0; wave < 3; wave++) {
          ctx.beginPath();
          ctx.lineWidth = 45 - wave * 12;
          const auraGrad = ctx.createLinearGradient(0, 0, width, 0);
          auraGrad.addColorStop(0, "rgba(0, 216, 74, 0)");
          auraGrad.addColorStop(0.3, `rgba(0, 216, 74, ${0.11 - wave * 0.02 * auroraAlpha})`);
          auraGrad.addColorStop(0.6, `rgba(255, 232, 74, ${0.08 - wave * 0.015 * auroraAlpha})`);
          auraGrad.addColorStop(1, "rgba(0, 90, 50, 0)");
          
          ctx.strokeStyle = auraGrad;

          for (let x = 0; x <= width; x += 15) {
            const noiseOffset = time * 0.005 + wave * 2;
            const y = height * 0.3 + Math.sin(x * 0.002 + noiseOffset) * 90 + Math.cos(x * 0.001 - noiseOffset) * 40;
            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Update and Render Carbonation bubbles
      // Scroll speed dynamically scaling bubble upward acceleration
      const speedOffset = scrollSpeed * 0.65;
      const targetBubbleCount = Math.min(250, 110 + Math.round(scrollSpeed * 5));
      
      // Gradually adjust bubble array density
      if (particles.current.length < targetBubbleCount) {
        particles.current.push(createBubble(false));
      } else if (particles.current.length > targetBubbleCount) {
        particles.current.pop();
      }

      particles.current.forEach((p) => {
        // Float upward
        p.y += (p.speedY - speedOffset);
        
        // Sinusoidal wobble sideways
        p.x += p.speedX + Math.sin(time * p.wobbleSpeed) * p.wobbleRange * 0.15;

        // Interaction: Repel from cursor
        const dx = p.x - mousePos.current.x;
        const dy = p.y - mousePos.current.y;
        const dist = Math?.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          const force = (110 - dist) / 110;
          const angle = Math.atan2(dy, dx);
          p.x += Math.cos(angle) * force * 11;
          p.y += Math.sin(angle) * force * 5; // disperse
        }

        // Recycle if scrolled past screen top boundary
        if (p.y < -20) {
          Object.assign(p, createBubble(false));
        }

        // Draw bubble
        ctx.beginPath();
        const grad = ctx.createRadialGradient(p.x, p.y, p.size * 0.1, p.x, p.y, p.size);
        grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        grad.addColorStop(0.3, p.color === "#00D84A" ? "rgba(0, 216, 74, 0.6)" : "rgba(255, 232, 74, 0.6)");
        grad.addColorStop(0.9, "rgba(255, 255, 255, 0.05)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = grad;
        ctx.globalAlpha = p.opacity;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      // 4. Update and Render Hover-Parallax Citrus slice layers
      citrusItems.current.forEach((item) => {
        // Map Citrus layers depending on page scrolling
        // Parallax calculates relative offset position relative to current scroll progress
        const scrollFactor = scrollProgress * 5.0; // multiplier range matching 600vh scroll
        
        // Local scroll coordinate positioning
        const localY = (item.y - scrollProgress * (height * 4.5)) * item.z;
        
        // Subtle floating sway motion using trigonometric functions
        const hoverSwayX = Math.sin(time * item.frequency + item.phase) * item.amplitude;
        const screenX = item.x + hoverSwayX;
        const screenY = localY;

        // Draw ONLY if inside readable screen margins (+ allowance for sizing clipping)
        if (screenY > -item.size * 2 && screenY < height + item.size * 2) {
          ctx.save();
          item.rotation += item.rotationSpeed;
          ctx.translate(screenX, screenY);
          ctx.rotate(item.rotation);
          
          // Apply scale depending on depth layer
          ctx.scale(item.z, item.z);
          
          if (item.type === "lemon") {
            drawCitrusSlice(ctx, item.size, "#FFE84A", "#F7CC2E");
          } else if (item.type === "lime") {
            drawCitrusSlice(ctx, item.size, "#00D84A", "#00A137");
          } else {
            drawIceSlice(ctx, item.size);
          }
          
          ctx.restore();
        }
      });

      animId = requestAnimationFrame(drawLoop);
    };

    drawLoop();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [scrollProgress, scrollSpeed]);

  // Color blending mathematical tool
  const lerpColor = (a: string, b: string, amount: number) => {
    const ah = parseInt(a.replace(/#/g, ""), 16),
      ar = (ah >> 16) & 0xff,
      ag = (ah >> 8) & 0xff,
      ab = ah & 0xff;
    const bh = parseInt(b.replace(/#/g, ""), 16),
      br = (bh >> 16) & 0xff,
      bg = (bh >> 8) & 0xff,
      bb = bh & 0xff;
    const rr = ar + amount * (br - ar),
      rg = ag + amount * (bg - ag),
      rb = ab + amount * (bb - ab);
    return "#" + (((1 << 24) + (rr << 16) + (rg << 8) + rb) | 0).toString(16).slice(1);
  };

  // Helper inside Canvas context to draw slice designs
  const drawCitrusSlice = (ctx: CanvasRenderingContext2D, size: number, colorPrimary: string, colorSecondary: string) => {
    // 1. Draw outer skin ring
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fillStyle = colorSecondary;
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0; // reset

    // 2. Draw white/light rind inner circle
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.94, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();

    // 3. Draw 8 segmented triangular pulps inside wedge
    const numWebs = 8;
    for (let i = 0; i < numWebs; i++) {
      const angleStart = (i * Math.PI * 2) / numWebs + 0.05;
      const angleEnd = ((i + 1) * Math.PI * 2) / numWebs - 0.05;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, size * 0.85, angleStart, angleEnd);
      ctx.closePath();

      // Soft pulp gradient glow
      const wedgesGrad = ctx.createRadialGradient(0, 0, size * 0.1, 0, 0, size * 0.82);
      wedgesGrad.addColorStop(0, "#FFFFFF");
      wedgesGrad.addColorStop(0.12, colorPrimary);
      wedgesGrad.addColorStop(0.9, colorSecondary);
      wedgesGrad.addColorStop(1.0, colorPrimary);

      ctx.fillStyle = wedgesGrad;
      ctx.fill();
    }

    // 4. Center hub core decoration
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.11, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
  };

  const drawIceSlice = (ctx: CanvasRenderingContext2D, size: number) => {
    // Draw faceted translucent ice block
    ctx.beginPath();
    ctx.moveTo(-size * 0.7, -size * 0.5);
    ctx.lineTo(size * 0.8, -size * 0.6);
    ctx.lineTo(size * 0.9, size * 0.6);
    ctx.lineTo(-size * 0.6, size * 0.7);
    ctx.closePath();

    ctx.shadowColor = "rgba(255,255,255,0.45)";
    ctx.shadowBlur = 6;
    
    const iceGrad = ctx.createLinearGradient(-size, -size, size, size);
    iceGrad.addColorStop(0, "rgba(221, 231, 232, 0.45)");
    iceGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.15)");
    iceGrad.addColorStop(1, "rgba(0, 216, 74, 0.3)");
    ctx.fillStyle = iceGrad;
    ctx.fill();
    
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // inner crystal structural fractals
    ctx.beginPath();
    ctx.moveTo(-size * 0.2, -size * 0.3);
    ctx.lineTo(size * 0.3, size * 0.1);
    ctx.moveTo(size * 0.2, -size * 0.2);
    ctx.lineTo(-size * 0.3, size * 0.4);
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    
    ctx.shadowBlur = 0; // reset
  };

  return (
    <div ref={containerRef} className="fixed inset-0 w-full h-screen z-0 overflow-hidden pointer-events-none select-none">
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
      
      {/* Absolute Ambient Soft Glow Overlays for depth overlay */}
      <div className="absolute top-0 left-0 w-full h-1/4 bg-gradient-to-b from-[#000e05]/30 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-[#000e05]/60 to-transparent pointer-events-none" />
    </div>
  );
}
