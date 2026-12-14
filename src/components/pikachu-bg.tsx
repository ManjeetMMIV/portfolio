"use client";

import { useEffect, useRef, useState } from "react";

interface BoltSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
}

interface ElectricBolt {
  segments: BoltSegment[];
  bornAt: number;
  ttl: number;
}

interface SparkMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  bornAt: number;
  ttl: number;
}

function buildLightningSegments(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  displace: number,
  depth: number,
  baseWidth: number
): BoltSegment[] {
  let points = [
    { x: x1, y: y1 },
    { x: x2, y: y2 },
  ];

  let curDisp = displace;
  for (let d = 0; d < depth; d++) {
    const next: { x: number; y: number }[] = [points[0]];
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const offset = (Math.random() - 0.5) * curDisp;
      next.push({
        x: (a.x + b.x) * 0.5 + nx * offset,
        y: (a.y + b.y) * 0.5 + ny * offset,
      });
      next.push(b);
    }
    points = next;
    curDisp *= 0.54;
  }

  const segments: BoltSegment[] = [];
  const total = points.length - 1;
  for (let i = 0; i < total; i++) {
    const t = i / total;
    segments.push({
      x1: points[i].x,
      y1: points[i].y,
      x2: points[i + 1].x,
      y2: points[i + 1].y,
      width: Math.max(0.6, baseWidth * (1 - t * 0.78)),
    });
  }

  if (total >= 6 && Math.random() < 0.55) {
    const branchIdx = Math.floor(total * (0.35 + Math.random() * 0.3));
    const origin = points[branchIdx];
    const mainAngle = Math.atan2(y2 - y1, x2 - x1);
    const branchAngle =
      mainAngle + (Math.random() < 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.45);
    const branchLen = Math.hypot(x2 - x1, y2 - y1) * (0.28 + Math.random() * 0.2);
    const branchSegs = buildLightningSegments(
      origin.x,
      origin.y,
      origin.x + Math.cos(branchAngle) * branchLen,
      origin.y + Math.sin(branchAngle) * branchLen,
      displace * 0.45,
      Math.max(2, depth - 1),
      baseWidth * 0.55
    );
    segments.push(...branchSegs);
  }

  return segments;
}

export function PikachuBackground() {
  const [isBlinking, setIsBlinking] = useState(false);
  const [isCharged, setIsCharged] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const leftPupilRef = useRef<SVGGElement>(null);
  const rightPupilRef = useRef<SVGGElement>(null);

  const lastMouseRef = useRef<{ x: number; y: number } | null>(null);
  const targetLookRef = useRef({ x: 0, y: 0 });
  const currentLookRef = useRef({ x: 0, y: 0 });
  const energyRef = useRef(0.12);
  const smoothedEnergyRef = useRef(0.12);
  const chargedRef = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let blinkTimeout: number;
    let blinkResetTimeout: number;

    const scheduleBlink = () => {
      const delay = 3200 + Math.random() * 2600;
      blinkTimeout = window.setTimeout(() => {
        setIsBlinking(true);
        blinkResetTimeout = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 145);
      }, delay);
    };
    scheduleBlink();

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetLookRef.current = {
        x: Math.max(-1, Math.min(1, nx)) * 5,
        y: Math.max(-1, Math.min(1, ny)) * 4,
      };

      if (lastMouseRef.current) {
        const dx = e.clientX - lastMouseRef.current.x;
        const dy = e.clientY - lastMouseRef.current.y;
        const dist = Math.hypot(dx, dy);
        energyRef.current = Math.min(1, energyRef.current + dist * 0.014);
      }
      lastMouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const bolts: ElectricBolt[] = [];
    const motes: SparkMote[] = [];
    let lastSpawnAt = 0;

    const spawnCheekArc = (
      cx: number,
      cy: number,
      dirBaseAngle: number,
      e: number,
      now: number
    ) => {
      const angle = dirBaseAngle + (Math.random() - 0.5) * 0.95;
      const reach = 34 + e * 96 + Math.random() * (18 + e * 38);
      const startR = 14;
      const sx = cx + Math.cos(angle) * startR;
      const sy = cy + Math.sin(angle) * startR;
      const ex = cx + Math.cos(angle) * reach;
      const ey = cy + Math.sin(angle) * reach;

      bolts.push({
        segments: buildLightningSegments(
          sx,
          sy,
          ex,
          ey,
          16 + e * 24,
          4,
          2.2 + e * 2.4
        ),
        bornAt: now,
        ttl: 120 + Math.random() * 90,
      });

      if (Math.random() < 0.35 + e * 0.5) {
        motes.push({
          x: sx + (Math.random() - 0.5) * 10,
          y: sy + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * (0.6 + e * 1.9),
          vy: Math.sin(angle) * (0.6 + e * 1.9) - 0.25,
          radius: 1.4 + Math.random() * (1.2 + e * 1.8),
          bornAt: now,
          ttl: 340 + Math.random() * 240,
        });
      }
    };

    let rafId = 0;
    const animate = (now: number) => {
      energyRef.current = Math.max(0.08, energyRef.current * 0.94);
      smoothedEnergyRef.current +=
        (energyRef.current - smoothedEnergyRef.current) * 0.15;
      const e = smoothedEnergyRef.current;

      // Mouth reacts smoothly when sparks surge vs calm state
      if (!chargedRef.current && e > 0.45) {
        chargedRef.current = true;
        setIsCharged(true);
      } else if (chargedRef.current && e < 0.26) {
        chargedRef.current = false;
        setIsCharged(false);
      }

      currentLookRef.current.x +=
        (targetLookRef.current.x - currentLookRef.current.x) * 0.12;
      currentLookRef.current.y +=
        (targetLookRef.current.y - currentLookRef.current.y) * 0.12;

      const eyeTransform = `translate(${currentLookRef.current.x.toFixed(
        2
      )}px, ${currentLookRef.current.y.toFixed(2)}px)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = eyeTransform;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = eyeTransform;

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (canvas && ctx) {
        const isDark = document.documentElement.classList.contains("dark");
        const outerRgb = isDark ? "250, 204, 21" : "202, 138, 4";
        const coreRgb = isDark ? "253, 224, 71" : "234, 179, 8";

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const spawnInterval = 340 - e * 285;
        if (now - lastSpawnAt >= spawnInterval) {
          lastSpawnAt = now;
          const burstCount = e > 0.55 ? 2 : 1;
          for (let i = 0; i < burstCount; i++) {
            spawnCheekArc(162, 352, Math.PI, e, now);
            spawnCheekArc(398, 352, 0, e, now);
          }
        }

        const drawCheekGlow = (cx: number, cy: number) => {
          const r = 34 + e * 40;
          const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
          grad.addColorStop(0, `rgba(${coreRgb}, ${0.18 + e * 0.38})`);
          grad.addColorStop(0.55, `rgba(${outerRgb}, ${0.1 + e * 0.22})`);
          grad.addColorStop(1, `rgba(${outerRgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        };
        drawCheekGlow(164, 352);
        drawCheekGlow(396, 352);

        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = bolts.length - 1; i >= 0; i--) {
          const bolt = bolts[i];
          const age = now - bolt.bornAt;
          if (age >= bolt.ttl) {
            bolts.splice(i, 1);
            continue;
          }
          const alpha = (1 - age / bolt.ttl) * (0.45 + e * 0.55);

          ctx.save();
          ctx.shadowColor = `rgba(${outerRgb}, 0.85)`;
          ctx.shadowBlur = 7 + e * 7;
          ctx.strokeStyle = `rgba(${outerRgb}, ${alpha.toFixed(3)})`;
          for (const seg of bolt.segments) {
            ctx.lineWidth = seg.width;
            ctx.beginPath();
            ctx.moveTo(seg.x1, seg.y1);
            ctx.lineTo(seg.x2, seg.y2);
            ctx.stroke();
          }

          ctx.shadowBlur = 0;
          ctx.strokeStyle = `rgba(${coreRgb}, ${(alpha * 0.85).toFixed(3)})`;
          for (const seg of bolt.segments) {
            ctx.lineWidth = Math.max(0.5, seg.width * 0.42);
            ctx.beginPath();
            ctx.moveTo(seg.x1, seg.y1);
            ctx.lineTo(seg.x2, seg.y2);
            ctx.stroke();
          }
          ctx.restore();
        }

        for (let i = motes.length - 1; i >= 0; i--) {
          const m = motes[i];
          const age = now - m.bornAt;
          if (age >= m.ttl) {
            motes.splice(i, 1);
            continue;
          }
          m.x += m.vx;
          m.y += m.vy;
          const alpha = (1 - age / m.ttl) * (0.45 + e * 0.5);
          ctx.fillStyle = `rgba(${coreRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      clearTimeout(blinkTimeout);
      clearTimeout(blinkResetTimeout);
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <div className="absolute -left-32 sm:-left-24 lg:-left-20 xl:-left-10 top-1/2 -translate-y-1/2 w-[500px] h-[500px] sm:w-[640px] sm:h-[640px] lg:w-[760px] lg:h-[760px] opacity-[0.15] dark:opacity-[0.17] animate-[pikachuFloat_7s_ease-in-out_infinite]">
        <svg viewBox="0 0 560 560" fill="none" className="w-full h-full">
          <defs>
            <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur1" />
              <feGaussianBlur stdDeviation="6.5" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <clipPath id="leftFierceEyeClip">
              <path d="M 184 248 L 252 276 L 252 330 L 184 330 Z" />
            </clipPath>
            <clipPath id="rightFierceEyeClip">
              <path d="M 376 248 L 308 276 L 308 330 L 376 330 Z" />
            </clipPath>
          </defs>

          <g
            filter="url(#neonGlow)"
            className="text-amber-500 dark:text-yellow-400"
          >
            {/* Left Symmetrical Outward Ear */}
            <g className="origin-[196px_190px] animate-[earLeft_5.5s_ease-in-out_infinite]">
              <path
                d="M190 198 C142 150, 80 86, 26 24 C90 46, 166 98, 214 152"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M54 64 C78 58, 102 60, 122 68"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>

            {/* Right Symmetrical Outward Ear */}
            <g className="origin-[364px_190px] animate-[earRight_6s_ease-in-out_infinite]">
              <path
                d="M370 198 C418 150, 480 86, 534 24 C470 46, 394 98, 346 152"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M506 64 C482 58, 458 60, 438 68"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>

            {/* Smooth Rounded Crown & Compact Face Silhouette */}
            <path
              d="M214 152 C254 134, 306 134, 346 152"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M190 198
                 C168 230, 158 264, 158 298
                 C146 332, 150 384, 180 418
                 C210 450, 244 462, 280 462
                 C316 462, 350 450, 380 418
                 C410 384, 414 332, 402 298
                 C402 264, 392 230, 370 198"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Angled Eyebrows & Inner Creases */}
            <path
              d="M188 248 Q220 262 248 276"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M244 268 Q252 256 248 240"
              stroke="currentColor"
              strokeWidth="3"
              strokeOpacity="0.8"
              strokeLinecap="round"
            />
            <path
              d="M372 248 Q340 262 312 276"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M316 268 Q308 256 312 240"
              stroke="currentColor"
              strokeWidth="3"
              strokeOpacity="0.8"
              strokeLinecap="round"
            />

            {/* Left Hooded Eye */}
            {isBlinking ? (
              <path
                d="M192 284 L246 296"
                stroke="currentColor"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            ) : (
              <g clipPath="url(#leftFierceEyeClip)">
                <circle
                  cx="220"
                  cy="284"
                  r="24"
                  stroke="currentColor"
                  strokeWidth="5.5"
                />
                <g ref={leftPupilRef}>
                  <circle
                    cx="220"
                    cy="284"
                    r="16"
                    fill="currentColor"
                    fillOpacity="0.36"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  />
                  <circle
                    cx="215"
                    cy="279"
                    r="7.5"
                    className="fill-amber-200 dark:fill-yellow-200"
                  />
                  <circle
                    cx="226"
                    cy="294"
                    r="2.8"
                    className="fill-amber-200 dark:fill-yellow-200"
                    fillOpacity="0.85"
                  />
                </g>
              </g>
            )}

            {/* Right Hooded Eye */}
            {isBlinking ? (
              <path
                d="M368 284 L314 296"
                stroke="currentColor"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            ) : (
              <g clipPath="url(#rightFierceEyeClip)">
                <circle
                  cx="340"
                  cy="284"
                  r="24"
                  stroke="currentColor"
                  strokeWidth="5.5"
                />
                <g ref={rightPupilRef}>
                  <circle
                    cx="340"
                    cy="284"
                    r="16"
                    fill="currentColor"
                    fillOpacity="0.36"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  />
                  <circle
                    cx="335"
                    cy="279"
                    r="7.5"
                    className="fill-amber-200 dark:fill-yellow-200"
                  />
                  <circle
                    cx="346"
                    cy="294"
                    r="2.8"
                    className="fill-amber-200 dark:fill-yellow-200"
                    fillOpacity="0.85"
                  />
                </g>
              </g>
            )}

            {/* Tiny Triangle Nose */}
            <path
              d="M275 314 L285 314 L280 321 Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Reactive Pikachu Mouth: calm subtle curve at rest, parts into subtle energized "Pika!" mouth on fast cursor surge */}
            <g className="transition-all duration-200">
              {isCharged ? (
                <g>
                  <path
                    d="M261 339 Q271 345 280 338 Q289 345 299 339"
                    stroke="currentColor"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M266 341 C268 359, 274 365, 280 365 C286 365, 292 359, 294 341"
                    fill="currentColor"
                    fillOpacity="0.16"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ) : (
                <path
                  d="M260 340 Q270 347 280 339 Q290 347 300 340"
                  stroke="currentColor"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>

            {/* Left Cheek Pouch */}
            <ellipse
              cx="166"
              cy="352"
              rx="16"
              ry="31"
              transform="rotate(-6 166 352)"
              stroke="currentColor"
              strokeWidth="5"
            />

            {/* Right Cheek Pouch */}
            <ellipse
              cx="394"
              cy="352"
              rx="16"
              ry="31"
              transform="rotate(6 394 352)"
              stroke="currentColor"
              strokeWidth="5"
            />
          </g>
        </svg>

        <canvas
          ref={canvasRef}
          width={560}
          height={560}
          className="pointer-events-none absolute inset-0 w-full h-full"
        />
      </div>
    </div>
  );
}
