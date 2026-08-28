import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Activity } from "lucide-react";

export default function ThreatCard({ card, index }) {
  const floatRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const el = floatRef.current;
    const { duration, delay } = card.float;
    const rotation = index % 2 === 0 ? 1.6 : -1.6;
    const travel = 10 + (index % 3) * 3;

    const tween = gsap.to(el, {
      y: `+=${travel}`,
      rotation,
      duration,
      delay,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    return () => tween.kill();
  }, [card.float, index]);

  return (
    <div className="sc-threat-card-anchor" style={card.position}>
      <div ref={floatRef}>
        <motion.div
          className="sc-threat-card"
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.9 + index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.045, y: -4, borderColor: "var(--border-hover)" }}
        >
          <div className="sc-threat-head">
            {card.tone === "info" ? (
              <Activity size={12} color="var(--info)" />
            ) : (
              <span className={`sc-status-dot tone-${card.tone}`} />
            )}
            <span className="sc-threat-tag">{card.tag}</span>
          </div>
          <p className="sc-threat-title">{card.title}</p>
          {card.detail && <p className="sc-threat-detail">{card.detail}</p>}
          {card.id === "analyzing" && (
            <span className="sc-threat-pulse" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
          )}
        </motion.div>
      </div>
    </div>
  );
}
