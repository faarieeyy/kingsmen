"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./HeroVideoScroll.module.css";

const DESKTOP_FRAMES = 180;
const MOBILE_FRAMES = 120;

export default function HeroVideoScroll() {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const skipBtnRef = useRef(null);
  const framesRef = useRef([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const totalFrames = isMobile ? MOBILE_FRAMES : DESKTOP_FRAMES;
  const frameFolder = isMobile ? "/hero-frames-mobile-mvp" : "/hero-frames-desktop";

  const drawSource = useCallback((ctx, cw, ch, src, alpha = 1) => {
    if (!src) return;
    const iw = src.width || src.naturalWidth;
    const ih = src.height || src.naturalHeight;
    if (!iw || !ih) return;

    const scale = Math.max(cw / iw, ch / ih);
    const nw = iw * scale;
    const nh = ih * scale;
    const nx = Math.round((cw - nw) / 2);
    const ny = Math.round((ch - nh) / 2);

    ctx.globalAlpha = alpha;
    ctx.drawImage(src, nx, ny, nw, nh);
  }, []);

  const drawBlended = useCallback(
    (srcA, srcB, blend) => {
      const canvas = canvasRef.current;
      if (!canvas || !srcA) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const cw = canvas.width;
      const ch = canvas.height;
      drawSource(ctx, cw, ch, srcA, 1);
      if (srcB && srcB !== srcA && blend > 0.02) {
        drawSource(ctx, cw, ch, srcB, blend);
      }
      ctx.globalAlpha = 1;
    },
    [drawSource]
  );

  const getBestFrame = useCallback(
    (targetIdx) => {
      const frames = framesRef.current;
      if (!frames.length) return null;
      if (frames[targetIdx]) return frames[targetIdx];
      for (let offset = 1; offset < totalFrames; offset++) {
        const prev = targetIdx - offset;
        if (prev >= 0 && frames[prev]) return frames[prev];
        const next = targetIdx + offset;
        if (next < totalFrames && frames[next]) return frames[next];
      }
      return null;
    },
    [totalFrames]
  );

  // Preload & GPU-decode frames into ImageBitmaps for zero-lag blitting on both Desktop & iOS/Android
  useEffect(() => {
    let active = true;
    const frames = new Array(totalFrames).fill(null);
    framesRef.current = frames;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      const first = getBestFrame(0);
      if (first) drawBlended(first, null, 0);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const loadFrame = (idx) =>
      new Promise((resolve) => {
        if (!active) return resolve();
        const img = new window.Image();
        img.decoding = "async";
        img.src = `${frameFolder}/frame_${String(idx).padStart(3, "0")}.webp`;
        img.onload = async () => {
          if (!active) return resolve();
          try {
            if (typeof createImageBitmap === "function") {
              const bitmap = await createImageBitmap(img);
              if (active) {
                frames[idx] = bitmap;
              } else {
                bitmap.close();
              }
            } else {
              frames[idx] = img;
            }
          } catch {
            frames[idx] = img;
          }
          if (active && idx === 0 && frames[0]) {
            drawBlended(frames[0], null, 0);
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    (async () => {
      await loadFrame(0);
      const keyframes = [];
      for (let i = 6; i < totalFrames; i += 6) keyframes.push(i);
      await Promise.all(keyframes.map(loadFrame));

      const remaining = [];
      for (let i = 1; i < totalFrames; i++) {
        if (i % 6 !== 0) remaining.push(i);
      }
      for (let i = 0; i < remaining.length; i += 10) {
        if (!active) break;
        await Promise.all(remaining.slice(i, i + 10).map(loadFrame));
      }
    })();

    return () => {
      active = false;
      window.removeEventListener("resize", resizeCanvas);
      frames.forEach((f) => {
        if (f && typeof f.close === "function") f.close();
      });
    };
  }, [totalFrames, frameFolder, drawBlended, getBestFrame]);

  // Unified smooth scroll animation loop (works identically on iOS, Android, and Desktop)
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const overlay = overlayRef.current;
    const content = contentRef.current;
    const skipBtn = skipBtnRef.current;
    if (!wrapper) return;

    let rafId = null;
    let targetProgress = 0;
    let smoothedProgress = 0;
    let lastDrawnExact = -1;

    const updateTargetFromScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      targetProgress = Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const tick = () => {
      smoothedProgress += (targetProgress - smoothedProgress) * 0.095;

      // 0 -> 0.78: scrub animation across the scroll track
      const animProgress = Math.min(1, smoothedProgress / 0.78);
      const exactFrame = animProgress * (totalFrames - 1);

      if (Math.abs(exactFrame - lastDrawnExact) > 0.008) {
        const idxA = Math.min(totalFrames - 1, Math.max(0, Math.floor(exactFrame)));
        const idxB = Math.min(totalFrames - 1, idxA + 1);
        const blend = exactFrame - idxA;
        const srcA = getBestFrame(idxA);
        const srcB = getBestFrame(idxB);
        if (srcA) {
          drawBlended(srcA, srcB, blend);
          lastDrawnExact = exactFrame;
        }
      }

      // 0.76 -> 0.94: gradually reveal overlay & hero section
      const heroProgress = Math.min(1, Math.max(0, (smoothedProgress - 0.76) / 0.18));
      if (overlay) {
        overlay.style.opacity = String(heroProgress * 0.65);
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

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (typeof window !== "undefined" && window.lenis) {
        window.lenis.off("scroll", onScroll);
      }
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [totalFrames, drawBlended, getBestFrame]);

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
          src={`${frameFolder}/frame_000.webp`}
          alt="Kingsmen Security Officers on Duty in Bangalore"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />

        {/* Unified GPU-decoded ImageBitmap canvas (Desktop + iOS/Android) */}
        <canvas ref={canvasRef} className={styles.canvas} />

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
