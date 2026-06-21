/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";

export function useSmoothScroll(lerpFactor = 0.085) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [smoothedScrollY, setSmoothedScrollY] = useState(0);
  const [scrollSpeed, setScrollSpeed] = useState(0);

  const targetScrollY = useRef(0);
  const currentScrollY = useRef(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    // Sync initial position
    targetScrollY.current = window.scrollY;
    currentScrollY.current = window.scrollY;

    const handleScroll = () => {
      targetScrollY.current = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    let animFrameId: number;
    let lastTime = performance.now();

    const updatePhysics = (now: number) => {
      const diff = targetScrollY.current - currentScrollY.current;
      
      // Calculate delta time
      const deltaTime = Math.min((now - lastTime) / 16.666, 4); // clamp behavior
      lastTime = now;

      // Apply lerp scaling with delta time for consistency across refresh rates
      const currentLerp = lerpFactor * deltaTime;

      if (Math.abs(diff) > 0.05) {
        currentScrollY.current += diff * currentLerp;
      } else {
        currentScrollY.current = targetScrollY.current;
      }

      // Compute speed (pixels per frame) for bubble turbulence animations
      const speed = Math.abs(currentScrollY.current - lastScrollY.current);
      setScrollSpeed(speed);
      lastScrollY.current = currentScrollY.current;

      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const maxScroll = docHeight - winHeight;

      const progress = maxScroll > 0 ? currentScrollY.current / maxScroll : 0;
      const boundedProgress = Math.max(0, Math.min(progress, 1));

      setScrollProgress(boundedProgress);
      setSmoothedScrollY(currentScrollY.current);

      animFrameId = requestAnimationFrame(updatePhysics);
    };

    animFrameId = requestAnimationFrame(updatePhysics);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animFrameId);
    };
  }, [lerpFactor]);

  // Utility method to scroll directly to a section progress percentage smoothly
  const scrollToProgress = (progressPercent: number) => {
    const docHeight = document.documentElement.scrollHeight;
    const winHeight = window.innerHeight;
    const maxScroll = docHeight - winHeight;
    if (maxScroll > 0) {
      window.scrollTo({
        top: maxScroll * progressPercent,
        behavior: "smooth"
      });
    }
  };

  return { scrollProgress, smoothedScrollY, scrollSpeed, scrollToProgress };
}
