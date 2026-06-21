/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, DragEvent, ChangeEvent } from "react";
import { Upload, Film, AlertCircle, RefreshCw } from "lucide-react";

interface ScrollVideoBackgroundProps {
  scrollProgress: number;
}

// Key for storing custom video in IndexedDB
const DB_NAME = "7upVideoBackgroundDB";
const STORE_NAME = "videos";
const VIDEO_KEY = "background_video";

export default function ScrollVideoBackground({ scrollProgress }: ScrollVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoSrc, setVideoSrc] = useState<string>("/assets/soda.mp4");
  const [isCustom, setIsCustom] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");

  // Target time based on scroll progress: linearly maps [0% - 100%] to [0s - 10s]
  const targetTime = scrollProgress * 10;

  // Retrieve custom video from IndexedDB on mount
  useEffect(() => {
    let request: IDBOpenDBRequest;
    try {
      request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      
      request.onsuccess = () => {
        const db = request.result;
        try {
          const transaction = db.transaction(STORE_NAME, "readonly");
          const store = transaction.objectStore(STORE_NAME);
          const getReq = store.get(VIDEO_KEY);
          
          getReq.onsuccess = () => {
            if (getReq.result) {
              const fileOrBlob = getReq.result;
              const url = URL.createObjectURL(fileOrBlob);
              setVideoSrc(url);
              setIsCustom(true);
              setHasError(false);
            }
          };
        } catch (e) {
          console.warn("IndexedDB transaction failed:", e);
        }
      };
    } catch (e) {
      console.warn("IndexedDB opening failed:", e);
    }
  }, []);

  // Smoothly interpolate video currentTime to the targetTime using requestAnimationFrame
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animFrameId: number;
    let lastTime = video.currentTime;

    const updateFrame = () => {
      if (video.readyState >= 2) {
        // Linearly ease towards targetTime for a buttery smooth visual drag
        const diff = targetTime - video.currentTime;
        
        // Easing constant (0.15 makes it responsive but highly fluid)
        if (Math.abs(diff) > 0.005) {
          video.currentTime += diff * 0.18;
        } else {
          video.currentTime = targetTime;
        }
      }
      animFrameId = requestAnimationFrame(updateFrame);
    };

    animFrameId = requestAnimationFrame(updateFrame);
    return () => cancelAnimationFrame(animFrameId);
  }, [targetTime]);

  // Handle errors for missing default video
  const handleVideoError = () => {
    console.warn("Could not load video asset at", videoSrc);
    if (!isCustom) {
      setHasError(true);
    }
  };

  // Setup indexedDB video storage helper
  const saveVideoToDB = (file: File) => {
    setLoadingMsg("Processing 7UP Video...");
    const url = URL.createObjectURL(file);
    setVideoSrc(url);
    setIsCustom(true);
    setHasError(false);

    try {
      const request = indexedDB.open(DB_NAME, 1);
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction(STORE_NAME, "readwrite");
        const store = transaction.objectStore(STORE_NAME);
        store.put(file, VIDEO_KEY);
        setLoadingMsg("");
      };
      request.onerror = () => {
        setLoadingMsg("");
      };
    } catch (e) {
      console.error(e);
      setLoadingMsg("");
    }
  };

  // Drag and drop events
  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type.startsWith("video/")) {
        saveVideoToDB(file);
      } else {
        alert("Please drop an MP4 or equivalent video file!");
      }
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      saveVideoToDB(files[0]);
    }
  };

  const clearCustomVideo = () => {
    try {
      const request = indexedDB.open(DB_NAME, 1);
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction(STORE_NAME, "readwrite");
        const store = transaction.objectStore(STORE_NAME);
        store.delete(VIDEO_KEY);
        setVideoSrc("/assets/soda.mp4");
        setIsCustom(false);
        setHasError(true); // reset fallback alert
      };
    } catch (e) {
      setVideoSrc("/assets/soda.mp4");
      setIsCustom(false);
    }
  };

  return (
    <>
      {/* 1. Backdrop Fixed Video Scroller Panel */}
      <div 
        id="scroll-video-container"
        className={`fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden transition-all duration-700 bg-gradient-to-b from-[#005A32] via-[#004225] to-[#001a0f]`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Actual mapped background video */}
        {!hasError && (
          <video
            ref={videoRef}
            src={videoSrc}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-85 mix-blend-screen"
            onError={handleVideoError}
          />
        )}

        {/* Floating Bubble Atmosphere on Top of/Behind Content */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="bubble absolute w-10 h-10 top-[18%] left-[12%] opacity-30 animate-pulse"></div>
          <div className="bubble absolute w-5 h-5 top-[55%] left-[6%] opacity-20"></div>
          <div className="bubble absolute w-14 h-14 bottom-[15%] right-[10%] opacity-25"></div>
          <div className="bubble absolute w-8 h-8 top-[12%] right-[22%] opacity-40"></div>
          <div className="bubble absolute w-16 h-16 top-[42%] right-[4%] opacity-15"></div>
        </div>
      </div>

      {/* 2. Seamless interactive drag-and-drop controller on top (Active only when video is dragover or fails) */}
      {isDragOver && (
        <div className="fixed inset-0 z-50 bg-[#005A32]/90 backdrop-blur-md flex flex-col items-center justify-center p-8 border-4 border-dashed border-[#00D84A] m-4 rounded-[40px]">
          <Upload className="w-16 h-16 text-electric-green animate-bounce mb-4" />
          <h2 className="font-display font-black text-3xl text-emerald-150 uppercase tracking-wider text-center">
            Drop Your 7UP Video Here!
          </h2>
          <p className="text-zinc-300 font-mono text-xs mt-2 text-center uppercase tracking-widest">
            Release to configure physical scroll synchronization
          </p>
        </div>
      )}

      {/* 3. Floating configuration widget in the bottom right context */}
      <div className="fixed bottom-6 right-24 z-40 select-none">
        <div className="glass max-w-[280px] p-4 rounded-2xl flex flex-col gap-2.5 shadow-2xl border border-white/10 relative">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-electric-green" />
              <span className="font-mono text-[9px] font-bold text-white uppercase tracking-widest leading-none">
                {isCustom ? "ACTIVE: SCRUB VIDEO" : "VIDEO BACKGROUND"}
              </span>
            </div>
            
            {isCustom && (
              <button 
                onClick={clearCustomVideo} 
                className="text-[9px] font-mono border border-red-500/30 text-red-400 hover:bg-red-500/20 px-1.5 py-0.5 rounded cursor-pointer transition-colors"
                title="Reset to default video"
              >
                RESET
              </button>
            )}
          </div>

          {hasError ? (
            <div className="flex flex-col gap-2 mt-1">
              <div className="flex items-start gap-1.5 text-amber-400">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p className="text-[10px] font-sans leading-snug">
                  Please load your 10-second 7UP video to activate the immersive scrolling timeline background!
                </p>
              </div>

              <label className="flex items-center justify-center gap-2 bg-[#00D84A] text-[#005A32] font-mono leading-none py-2 px-3 rounded-lg text-[10px] font-black uppercase cursor-pointer hover:bg-[#FFE84A] transition-all hover:scale-[1.02] active:scale-[0.98]">
                <Upload className="w-3.5 h-3.5" />
                Select Video File
                <input 
                  type="file" 
                  accept="video/*" 
                  className="hidden" 
                  onChange={handleFileChange} 
                />
              </label>
              
              <span className="text-[8px] text-zinc-400 text-center font-mono uppercase tracking-wider block">
                (Drag & drop works anywhere on screen)
              </span>
            </div>
          ) : (
            <div className="flex flex-col gap-1.5 font-mono text-[9.5px]">
              <div className="flex justify-between text-[#DDE7E8]">
                <span className="opacity-60">TARGET_TIME:</span>
                <span className="text-[#00D84A] font-bold">{targetTime.toFixed(2)}s</span>
              </div>
              <div className="flex justify-between text-[#DDE7E8]">
                <span className="opacity-60">SOURCE:</span>
                <span className="truncate max-w-[120px] text-[#FFE84A]">{isCustom ? "User Clip" : "Default (soda.mp4)"}</span>
              </div>
              
              {loadingMsg && (
                <div className="flex items-center gap-1.5 text-[#00D84A] animate-pulse mt-0.5">
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  <span>{loadingMsg}</span>
                </div>
              )}

              <label className="text-[8px] text-[#00D84A]/60 hover:text-white uppercase transition-colors tracking-widest text-center mt-1 pt-1.5 border-t border-white/5 cursor-pointer flex items-center justify-center gap-1">
                <span>CHANGE BACKGROUND VIDEO</span>
                <input 
                  type="file" 
                  accept="video/*" 
                  className="hidden" 
                  onChange={handleFileChange} 
                />
              </label>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
