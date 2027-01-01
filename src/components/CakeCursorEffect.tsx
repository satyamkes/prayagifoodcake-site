"use client";

import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export function CakeCursorEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let currentRadius = 12;
    let targetRadius = 12;
    let ringAlpha = 0;
    let isInteractive = false;
    let rafId = 0;
    const ripples: Ripple[] = [];

    const checkInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest("a, button, [role='button'], select, label[for]")
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (ringX < 0) {
        ringX = targetX;
        ringY = targetY;
      }
      isInteractive = checkInteractive(e.target);
      targetRadius = isInteractive ? 19 : 12;
      ringAlpha = 0.55;
    };

    const onPointerLeave = () => {
      ringAlpha = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.45,
      });
      if (ripples.length > 12) ripples.shift();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      const strokeColor = isDark ? "226, 199, 153" : "107, 33, 58"; // champagne gold in dark, velvet berry in light
      const accentColor = "201, 162, 107"; // champagne gold

      // Smooth trailing halo for desktop mouse pointer
      if (ringAlpha > 0.01 && ringX >= 0) {
        ringX += (targetX - ringX) * 0.2;
        ringY += (targetY - ringY) * 0.2;
        currentRadius += (targetRadius - currentRadius) * 0.2;

        ctx.save();
        ctx.beginPath();
        ctx.arc(ringX, ringY, currentRadius, 0, Math.PI * 2);
        ctx.strokeStyle = isInteractive
          ? `rgba(${accentColor}, ${ringAlpha})`
          : `rgba(${strokeColor}, ${ringAlpha * 0.65})`;
        ctx.lineWidth = isInteractive ? 1.5 : 1.1;
        ctx.stroke();
        ctx.restore();
      }

      // Subtle architectural tap/click ripple (works on both mobile and desktop)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 1.6;
        r.alpha -= 0.022;

        if (r.alpha <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentColor}, ${r.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  );
}
