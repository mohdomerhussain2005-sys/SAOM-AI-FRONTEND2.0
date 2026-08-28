import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { heroMetrics } from "../../data/showcaseData";

function Metric({ metric, index }) {
  const valueRef = useRef(null);
  const wrapRef = useRef(null);
  const inView = useInView(wrapRef, { once: true, margin: "-10% 0px" });

  useEffect(() => {
    if (!inView) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (metric.isNumeric && !reduceMotion) {
      const counter = { val: 0 };
      gsap.to(counter, {
        val: metric.value,
        duration: 1.4,
        delay: 0.15 * index,
        ease: "power2.out",
        onUpdate: () => {
          if (valueRef.current) {
            valueRef.current.textContent = `${counter.val.toFixed(1)}${metric.suffix ?? ""}`;
          }
        },
      });
    } else if (valueRef.current) {
      valueRef.current.textContent = metric.value;
    }
  }, [inView, index, metric]);

  return (
    <motion.div
      className="sc-metric"
      ref={wrapRef}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="sc-metric-value" ref={valueRef}>
        {metric.isNumeric ? `0${metric.suffix ?? ""}` : metric.value}
      </div>
      <div className="sc-metric-label">{metric.label}</div>
    </motion.div>
  );
}

export default function MetricsStrip() {
  return (
    <div className="sc-metrics">
      {heroMetrics.map((metric, i) => (
        <Metric key={metric.id} metric={metric} index={i} />
      ))}
    </div>
  );
}
