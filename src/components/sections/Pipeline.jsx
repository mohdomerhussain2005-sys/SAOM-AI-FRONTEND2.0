import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pipelineStages } from "../../data/landingData";

gsap.registerPlugin(ScrollTrigger);

// Kept in sync with the CSS custom properties of the same name so the
// scroll-driven JS (which can't read CSS vars cheaply on every frame)
// stays visually identical to the static tone classes.
const TONE_COLORS = {
  detect: "#ef5b5b",
  analyze: "#6ea8fe",
  orchestrate: "#e8a23d",
  respond: "#4fd18b",
};

const TRACK_W = 560;
const TRACK_H = 240;
const TRACK_Y = 120;
const MARKER_X = [40, 200, 360, 520];

export default function Pipeline() {
  const pinRef = useRef(null);
  const panelRefs = useRef([]);
  const indexRefs = useRef([]);
  const markerRefs = useRef([]);
  const dotRef = useRef(null);
  const annotationRef = useRef(null);
  const lineProgressRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setActiveStage = (idx) => {
      pipelineStages.forEach((stage, i) => {
        const panel = panelRefs.current[i];
        const indexItem = indexRefs.current[i];
        const marker = markerRefs.current[i];
        if (panel) gsap.to(panel, { opacity: i === idx ? 1 : 0, duration: 0.3, ease: "power1.out" });
        if (indexItem) {
          indexItem.classList.toggle("is-active", i === idx);
          indexItem.style.borderColor = i === idx ? TONE_COLORS[stage.tone] : "";
        }
        if (marker) {
          marker.setAttribute("fill", i <= idx ? TONE_COLORS[stage.tone] : "var(--line)");
          marker.setAttribute("r", i === idx ? 6 : 4);
        }
      });
      if (annotationRef.current) {
        annotationRef.current.textContent = pipelineStages[idx].annotation;
        annotationRef.current.style.borderColor = TONE_COLORS[pipelineStages[idx].tone];
      }
      if (dotRef.current) {
        dotRef.current.setAttribute("fill", TONE_COLORS[pipelineStages[idx].tone]);
      }
    };

    setActiveStage(0);

    if (reduceMotion) {
      // Show the final, most informative state without motion.
      setActiveStage(pipelineStages.length - 1);
      if (dotRef.current) dotRef.current.setAttribute("cx", MARKER_X[MARKER_X.length - 1]);
      return;
    }

    let lastIdx = 0;
    const st = ScrollTrigger.create({
      trigger: pinRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        const progress = self.progress;
        const x = TRACK_W === 0 ? 0 : MARKER_X[0] + progress * (MARKER_X[MARKER_X.length - 1] - MARKER_X[0]);
        if (dotRef.current) dotRef.current.setAttribute("cx", x.toFixed(1));
        if (lineProgressRef.current) lineProgressRef.current.setAttribute("x2", x.toFixed(1));

        const idx = Math.min(pipelineStages.length - 1, Math.floor(progress * pipelineStages.length));
        if (idx !== lastIdx) {
          lastIdx = idx;
          setActiveStage(idx);
        }
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section className="saom-pipeline-pin" id="pipeline" ref={pinRef}>
      <div className="saom-pipeline-stage-wrap">
        <div className="saom-pipeline-head">
          <span className="saom-eyebrow">The Platform</span>
          <h2 className="saom-section-title">From signal to resolved threat.</h2>
        </div>

        <div className="saom-pipeline-index">
          {pipelineStages.map((stage, i) => (
            <div className="saom-pipeline-index-item" key={stage.id} ref={(el) => (indexRefs.current[i] = el)}>
              {stage.index} — {stage.label}
            </div>
          ))}
        </div>

        <div className="saom-pipeline-body">
          <div className="saom-pipeline-copy">
            {pipelineStages.map((stage, i) => (
              <div className="saom-pipeline-stage-panel" key={stage.id} ref={(el) => (panelRefs.current[i] = el)} style={{ opacity: i === 0 ? 1 : 0 }}>
                <div className={`saom-pipeline-num saom-tone-${stage.tone}`}>{stage.index}</div>
                <h3 className="saom-pipeline-heading">{stage.heading}</h3>
                <p className="saom-pipeline-desc">{stage.body}</p>
              </div>
            ))}
          </div>

          <div className="saom-pipeline-stage" data-cursor="inspect">
            <svg className="saom-pipeline-track-svg" viewBox={`0 0 ${TRACK_W} ${TRACK_H}`} role="presentation" aria-hidden="true">
              <line x1={MARKER_X[0]} y1={TRACK_Y} x2={MARKER_X[MARKER_X.length - 1]} y2={TRACK_Y} stroke="var(--line)" strokeWidth="1.5" />
              <line ref={lineProgressRef} x1={MARKER_X[0]} y1={TRACK_Y} x2={MARKER_X[0]} y2={TRACK_Y} stroke="var(--blue)" strokeWidth="1.5" opacity="0.7" />

              {MARKER_X.map((x, i) => (
                <circle key={i} ref={(el) => (markerRefs.current[i] = el)} cx={x} cy={TRACK_Y} r={i === 0 ? 6 : 4} fill="var(--line)" />
              ))}

              <circle ref={dotRef} cx={MARKER_X[0]} cy={TRACK_Y} r="7" fill={TONE_COLORS.detect} />
            </svg>
            <div className="saom-pipeline-annotation" ref={annotationRef}>
              {pipelineStages[0].annotation}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
