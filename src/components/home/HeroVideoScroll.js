"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./HeroVideoScroll.module.css";

const DESKTOP_FRAMES = 90;

export default function HeroVideoScroll() {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const skipBtnRef = useRef(null);
  const imagesRef = useRef([]);
  const [isMobile, setIsMobile] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const drawFrame = useCallback((img) => {
    const canvas = canvasRef.current;
    if (!canvas || !img || !img.complete || !img.naturalWidth) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    if (!iw || !ih) return;

    const scale = Math.max(cw / iw, ch / ih);
    const nw = iw * scale;
    const nh = ih * scale;
    const nx = Math.round((cw - nw) / 2);
    const ny = Math.round((ch - nh) / 2);

    ctx.drawImage(img, nx, ny, nw, nh);
  }, []);

  const getBestFrame = useCallback((targetIdx) => {
    const images = imagesRef.current;
    if (!images.length) return null;
    if (images[targetIdx]?.complete && images[targetIdx]?.naturalWidth > 0) {
      return images[targetIdx];
    }
    for (let offset = 1; offset < DESKTOP_FRAMES; offset++) {
      const prev = targetIdx - offset;
      if (prev >= 0 && images[prev]?.complete && images[prev]?.naturalWidth > 0) {
        return images[prev];
      }
      const next = targetIdx + offset;
      if (next < DESKTOP_FRAMES && images[next]?.complete && images[next]?.naturalWidth > 0) {
        return images[next];
      }
    }
    return null;
  }, []);

  // Desktop: preload & decode 90 enhanced WebP frames for zero-lag canvas scrubbing
  useEffect(() => {
    if (isMobile) return;
    let active = true;
    const images = new Array(DESKTOP_FRAMES);
    imagesRef.current = images;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      const first = getBestFrame(0);
      if (first) drawFrame(first);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const loadFrame = (idx) =>
      new Promise((resolve) => {
        if (!active) return resolve();
        const img = new window.Image();
        img.src = `/hero-frames-desktop/frame_${String(idx).padStart(3, "0")}.webp`;
        img.onload = async () => {
          if (typeof img.decode === "function") {
            try {
              await img.decode();
            } catch {
              // Ignore decode error on aborted frames
            }
          }
          if (active && idx === 0) drawFrame(img);
          resolve();
        };
        img.onerror = () => resolve();
        images[idx] = img;
      });

    (async () => {
      // Phase 1: frame 0 + every 5th keyframe immediately
      await loadFrame(0);
      const keyframes = [];
      for (let i = 5; i < DESKTOP_FRAMES; i += 5) keyframes.push(i);
      await Promise.all(keyframes.map(loadFrame));

      // Phase 2: remaining frames in small batches so main thread stays 60fps
      const remaining = [];
      for (let i = 1; i < DESKTOP_FRAMES; i++) {
        if (i % 5 !== 0) remaining.push(i);
      }
      for (let i = 0; i < remaining.length; i += 8) {
        if (!active) break;
        await Promise.all(remaining.slice(i, i + 8).map(loadFrame));
      }
    })();

    return () => {
      active = false;
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [isMobile, drawFrame, getBestFrame]);

  // Unified smooth scroll animation loop (Desktop canvas + Mobile video)
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const overlay = overlayRef.current;
    const content = contentRef.current;
    const skipBtn = skipBtnRef.current;
    if (!wrapper) return;

    let rafId = null;
    let targetProgress = 0;
    let smoothedProgress = 0;
    let lastDrawnFrame = -1;

    const updateTargetFromScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      targetProgress = Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const tick = () => {
      smoothedProgress += (targetProgress - smoothedProgress) * 0.12;

      // 0 -> 0.78: scrub animation at a calm, readable pace
      const animProgress = Math.min(1, smoothedProgress / 0.78);

      if (!isMobile) {
        const frameIdx = Math.min(
          DESKTOP_FRAMES - 1,
          Math.max(0, Math.round(animProgress * (DESKTOP_FRAMES - 1)))
        );
        if (frameIdx !== lastDrawnFrame) {
          const img = getBestFrame(frameIdx);
          if (img) {
            drawFrame(img);
            lastDrawnFrame = frameIdx;
          }
        }
      } else {
        const video = videoRef.current;
        if (
          video &&
          video.readyState >= 2 &&
          video.duration &&
          Number.isFinite(video.duration) &&
          !video.seeking
        ) {
          const targetTime = animProgress * video.duration;
          if (Math.abs(video.currentTime - targetTime) > 0.04) {
            video.currentTime = targetTime;
          }
        }
      }

      // 0.76 -> 0.94: gradually reveal overlay & hero section
      const heroProgress = Math.min(1, Math.max(0, (smoothedProgress - 0.76) / 0.18));
      if (overlay) {
        overlay.style.opacity = String(heroProgress * 0.88);
      }
      if (content) {
        content.style.opacity = String(heroProgress);
        content.style.transform = `translate3d(0, ${(1 - heroProgress) * 28}px, 0)`;
        content.style.pointerEvents = heroProgress > 0.25 ? "auto" : "none";
      }
      if (skipBtn) {
        const showSkip = heroProgress < 0.85;
        skipBtn.style.opacity = showSkip ? "1" : "0";
        skipBtn.style.pointerEvents = showSkip ? "auto" : "none";
      }

      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => updateTargetFromScroll();
    updateTargetFromScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    if (typeof window !== "undefined" && window.lenis) {
      window.lenis.on("scroll", onScroll);
    }

    const video = videoRef.current;
    const onLoadedData = () => {
      setVideoReady(true);
      updateTargetFromScroll();
    };
    if (video) {
      video.addEventListener("loadeddata", onLoadedData);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (typeof window !== "undefined" && window.lenis) {
        window.lenis.off("scroll", onScroll);
      }
      if (video) {
        video.removeEventListener("loadeddata", onLoadedData);
      }
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isMobile, drawFrame, getBestFrame]);

  const handleSkipToHero = () => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
    const targetY = wrapperTop + scrollable * 0.96;

    if (typeof window !== "undefined" && window.lenis) {
      window.lenis.scrollTo(targetY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section ref={wrapperRef} className={styles.wrapper}>
      <div className={styles.stickyContainer}>
        {/* Instant poster fallback */}
        <Image
          src="/hero-frames-desktop/frame_000.webp"
          alt="Kingsmen Security Officers on Duty in Bangalore"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />

        {/* Desktop: 90 enhanced WebP frames on hardware canvas (zero lag) */}
        {!isMobile && <canvas ref={canvasRef} className={styles.canvas} />}

        {/* Mobile: smooth scroll-synced MP4 */}
        {isMobile && (
          <video
            ref={videoRef}
            src="/248824_gwr_video_mvp.mp4"
            poster="/hero-frames/frame_0000.webp"
            muted
            playsInline
            preload="auto"
            className={`${styles.scrollVideo} ${videoReady ? styles.scrollVideoVisible : ""}`}
          />
        )}

        <div ref={overlayRef} className={styles.overlay} style={{ opacity: 0 }} />

        <div
          ref={contentRef}
          className={styles.contentLayer}
          style={{ opacity: 0, transform: "translate3d(0, 28px, 0)", pointerEvents: "none" }}
        >
          <div className="container">
            <div className={styles.heroContent}>
              <h1 className={styles.headline}>
                <span>SECURITY.</span>{" "}
                <span>DISCIPLINE.</span>{" "}
                <span className={styles.goldText}>TRUST.</span>
              </h1>
              <p className={styles.supportCopy}>
                Premier security and integrated facility management deployed across Bangalore.
              </p>
              <div className={styles.actions}>
                <Link href="/security-audit-bangalore" className="primary-btn">
                  REQUEST ASSESSMENT
                </Link>
                <Link href="/services" className={styles.secondaryBtn}>
                  EXPLORE SERVICES
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Skip button to jump straight to the hero section */}
        <button
          ref={skipBtnRef}
          type="button"
          onClick={handleSkipToHero}
          className={styles.skipBtn}
          aria-label="Skip intro animation to hero section"
        >
          SKIP INTRO →
        </button>
      </div>
    </section>
  );
}
