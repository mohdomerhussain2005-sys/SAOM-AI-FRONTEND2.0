import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";

const SIZE = 440;
const CENTER = SIZE / 2;
const RADIUS = 168;

// Deterministic pseudo-random generator so the dot field is stable
// across renders but still looks organically scattered.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function useNetworkDots(count) {
  return useMemo(() => {
    const rand = mulberry32(1337);
    const dots = [];
    let attempts = 0;
    while (dots.length < count && attempts < count * 12) {
      attempts += 1;
      const angle = rand() * Math.PI * 2;
      // bias radius toward the outer 2/3 so the field reads like
      // scattered landmasses rather than a solid disc
      const r = RADIUS * (0.18 + 0.8 * Math.sqrt(rand()));
      const x = CENTER + Math.cos(angle) * r;
      const y = CENTER + Math.sin(angle) * r * 0.98;
      const dist = Math.hypot(x - CENTER, y - CENTER);
      if (dist > RADIUS - 4) continue;
      dots.push({
        x,
        y,
        r: 0.7 + rand() * 1.1,
        opacity: 0.25 + rand() * 0.5,
        pulse: rand() > 0.92,
        delay: rand() * 4,
      });
    }
    return dots;
  }, [count]);
}

const THREAT_MARKERS = [
  { x: CENTER - 132, y: CENTER + 24 },
  { x: CENTER + 142, y: CENTER - 96 },
];

export default function CyberGlobe() {
  const dots = useNetworkDots(150);
  const rootRef = useRef(null);
  const scanRef = useRef(null);
  const orbitDotRefs = useRef([]);
  const globeGroupRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduceMotion) return;

      // Slow ambient rotation of the whole globe/dot field.
      gsap.to(globeGroupRef.current, {
        rotate: 360,
        transformOrigin: `${CENTER}px ${CENTER}px`,
        duration: 140,
        repeat: -1,
        ease: "none",
      });

      // Vertical scanning sweep, clipped to the globe circle.
      gsap.fromTo(
        scanRef.current,
        { y: CENTER - RADIUS - 20 },
        {
          y: CENTER + RADIUS + 20,
          duration: 3.6,
          repeat: -1,
          ease: "power1.inOut",
          repeatDelay: 1.2,
        }
      );

      // Orbital satellites: each rotator spins uniformly in local
      // (pre-squash) space, which the parent ellipse-scale group
      // then bends into elliptical motion.
      orbitDotRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          rotation: 360,
          transformOrigin: "0px 0px",
          duration: 16 + i * 9,
          repeat: -1,
          ease: "none",
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="sc-globe-wrap" ref={rootRef} aria-hidden="true">
      <div className="sc-globe-glow" />
      <svg
        className="sc-globe-svg"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label="Animated global threat monitoring visualization"
      >
        <defs>
          <radialGradient id="sc-globe-fill" cx="42%" cy="38%" r="70%">
            <stop offset="0%" stopColor="#101c29" />
            <stop offset="70%" stopColor="#0a121c" />
            <stop offset="100%" stopColor="#050a10" />
          </radialGradient>
          <clipPath id="sc-globe-clip">
            <circle cx={CENTER} cy={CENTER} r={RADIUS} />
          </clipPath>
          <linearGradient id="sc-scan-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Orbital rings + satellites, sit behind the globe */}
        <g transform={`translate(${CENTER} ${CENTER}) rotate(-18)`}>
          <g transform="scale(1, 0.3)">
            <circle r={RADIUS + 46} fill="none" stroke="var(--border)" strokeWidth="1" opacity="0.55" />
            <g ref={(el) => (orbitDotRefs.current[0] = el)}>
              <circle cx={RADIUS + 46} cy="0" r="3.4" fill="var(--accent)" opacity="0.9" />
            </g>
          </g>
        </g>
        <g transform={`translate(${CENTER} ${CENTER}) rotate(12)`}>
          <g transform="scale(1, 0.24)">
            <circle r={RADIUS + 78} fill="none" stroke="var(--border)" strokeWidth="1" opacity="0.35" />
            <g ref={(el) => (orbitDotRefs.current[1] = el)}>
              <circle cx={RADIUS + 78} cy="0" r="2.6" fill="var(--info)" opacity="0.85" />
            </g>
          </g>
        </g>

        {/* Rotating globe group */}
        <g ref={globeGroupRef}>
          <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="url(#sc-globe-fill)" stroke="var(--border)" strokeWidth="1.2" />

          <g clipPath="url(#sc-globe-clip)">
            {/* latitude lines */}
            {[-0.62, -0.32, 0, 0.32, 0.62].map((f, i) => (
              <ellipse
                key={`lat-${i}`}
                cx={CENTER}
                cy={CENTER + RADIUS * f}
                rx={RADIUS * Math.sqrt(1 - f * f)}
                ry={6}
                fill="none"
                stroke="#2a3a4c"
                strokeWidth="0.6"
                opacity="0.5"
              />
            ))}
            {/* meridian lines */}
            {[0, 30, 60, 90, 120, 150].map((deg, i) => (
              <ellipse
                key={`mer-${i}`}
                cx={CENTER}
                cy={CENTER}
                rx={RADIUS * Math.abs(Math.cos((deg * Math.PI) / 180)) || 1.4}
                ry={RADIUS}
                fill="none"
                stroke="#2a3a4c"
                strokeWidth="0.6"
                opacity="0.4"
              />
            ))}

            {/* network / geographic dot field */}
            {dots.map((d, i) => (
              <circle
                key={i}
                cx={d.x}
                cy={d.y}
                r={d.r}
                fill={d.pulse ? "var(--accent)" : "#c7d3e0"}
                opacity={d.opacity}
                className={d.pulse ? "sc-globe-dot-pulse" : undefined}
                style={d.pulse ? { animationDelay: `${d.delay}s` } : undefined}
              />
            ))}

            {/* scan sweep */}
            <rect ref={scanRef} x={CENTER - RADIUS - 20} width={(RADIUS + 20) * 2} height="46" fill="url(#sc-scan-gradient)" />
          </g>

          <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="var(--border)" strokeWidth="1" opacity="0.8" />
        </g>

        {/* threat markers on the surface, outside the rotating group so they stay legible */}
        {THREAT_MARKERS.map((m, i) => (
          <g key={i} transform={`translate(${m.x} ${m.y})`}>
            <circle r="4.5" fill="none" stroke="var(--accent)" strokeWidth="1" className="sc-globe-marker-ring" />
            <circle r="2.2" fill="var(--accent)" />
          </g>
        ))}
      </svg>
    </div>
  );
}
