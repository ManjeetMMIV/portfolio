"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulseOffset: number;
  isHub: boolean;
}

interface EdgePulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
}

export function RightConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NodePoint[] = [];
    const pulses: EdgePulse[] = [];
    const mouseRef = { x: -9999, y: -9999, active: false };
    let lastMousePos: { x: number; y: number } | null = null;
    let energy = 0.15;

    const initNodes = (w: number, h: number) => {
      const count = Math.max(18, Math.min(30, Math.floor((w * h) / 14000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: 24 + Math.random() * Math.max(40, w - 48),
        y: 36 + Math.random() * Math.max(60, h - 72),
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: idx % 5 === 0 ? 3.4 : 1.7 + Math.random() * 1.4,
        pulseOffset: Math.random() * Math.PI * 2,
        isHub: idx % 5 === 0,
      }));
      pulses.length = 0;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      if (nodes.length === 0) {
        initNodes(width, height);
      } else {
        for (const n of nodes) {
          n.x = Math.min(width - 20, Math.max(20, n.x));
          n.y = Math.min(height - 20, Math.max(20, n.y));
        }
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.x = e.clientX - rect.left;
      mouseRef.y = e.clientY - rect.top;
      mouseRef.active =
        e.clientX >= rect.left - 80 &&
        e.clientX <= rect.right &&
        e.clientY >= 0 &&
        e.clientY <= window.innerHeight;

      if (lastMousePos) {
        const dist = Math.hypot(
          e.clientX - lastMousePos.x,
          e.clientY - lastMousePos.y
        );
        energy = Math.min(1, energy + dist * 0.01);
      }
      lastMousePos = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.active = false;
    };

    let rafId = 0;
    let lastPulseSpawn = 0;

    const draw = (now: number) => {
      const ctx = canvas.getContext("2d");
      if (!ctx || width <= 0 || height <= 0) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      energy = Math.max(0.14, energy * 0.96);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      const baseRgb = isDark ? "250, 204, 21" : "202, 138, 4";
      const glowRgb = isDark ? "253, 224, 71" : "234, 179, 8";
      const maxDist = Math.min(165, Math.max(115, width * 0.56));

      if (!reducedMotion) {
        for (const n of nodes) {
          n.x += n.vx * (1 + energy * 0.7);
          n.y += n.vy * (1 + energy * 0.7);

          if (n.x < 18 || n.x > width - 18) n.vx *= -1;
          if (n.y < 28 || n.y > height - 28) n.vy *= -1;
          n.x = Math.min(width - 18, Math.max(18, n.x));
          n.y = Math.min(height - 28, Math.max(28, n.y));

          if (mouseRef.active) {
            const dx = mouseRef.x - n.x;
            const dy = mouseRef.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d > 24 && d < 170) {
              n.x += (dx / d) * 0.32;
              n.y += (dy / d) * 0.32;
            }
          }
        }
      }

      const activeEdges: [number, number][] = [];

      // Draw graph edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            activeEdges.push([i, j]);
            const t = 1 - dist / maxDist;
            const alpha = t * (isDark ? 0.2 : 0.17);
            ctx.strokeStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = a.isHub || b.isHub ? 1.2 : 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw subtle cursor tether lines when hovering on right side
      if (mouseRef.active) {
        for (const n of nodes) {
          const dist = Math.hypot(mouseRef.x - n.x, mouseRef.y - n.y);
          if (dist < 175) {
            const alpha = (1 - dist / 175) * (isDark ? 0.34 : 0.28);
            ctx.strokeStyle = `rgba(${glowRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouseRef.x, mouseRef.y);
            ctx.stroke();
          }
        }
      }

      // Spawn traveling electric signal pulses along graph edges
      if (
        !reducedMotion &&
        activeEdges.length > 0 &&
        now - lastPulseSpawn > 420 - energy * 240
      ) {
        lastPulseSpawn = now;
        const [fromIdx, toIdx] =
          activeEdges[Math.floor(Math.random() * activeEdges.length)];
        pulses.push({
          fromIdx,
          toIdx,
          progress: 0,
          speed: 0.016 + energy * 0.025,
        });
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.progress += p.speed;
        if (p.progress >= 1 || !nodes[p.fromIdx] || !nodes[p.toIdx]) {
          pulses.splice(i, 1);
          continue;
        }
        const a = nodes[p.fromIdx];
        const b = nodes[p.toIdx];
        const px = a.x + (b.x - a.x) * p.progress;
        const py = a.y + (b.y - a.y) * p.progress;
        const fade = Math.sin(p.progress * Math.PI);

        ctx.save();
        ctx.shadowColor = `rgba(${glowRgb}, 0.85)`;
        ctx.shadowBlur = 8;
        ctx.fillStyle = `rgba(${glowRgb}, ${(fade * 0.72).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw glowing nodes & subtle hub halos
      for (const n of nodes) {
        const breathe = reducedMotion
          ? 0.5
          : 0.5 + 0.5 * Math.sin(now * 0.0022 + n.pulseOffset);
        const alpha = (isDark ? 0.24 : 0.2) + breathe * 0.14;

        if (n.isHub) {
          ctx.strokeStyle = `rgba(${baseRgb}, ${(alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + 4 + breathe * 2, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${glowRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    rafId = requestAnimationFrame(draw);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed right-0 top-0 bottom-0 z-0 hidden lg:block w-[calc((100vw-44rem)/2)] min-w-[160px] overflow-hidden select-none"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 22%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 22%, black 92%, transparent 100%)",
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
