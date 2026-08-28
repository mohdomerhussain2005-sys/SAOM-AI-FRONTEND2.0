import { motion } from "framer-motion";
import { autonomySpectrum } from "../../data/landingData";

const EASE = [0.16, 1, 0.3, 1];

export default function Autonomy() {
  return (
    <section className="saom-section" id="autonomy">
      <div className="saom-section-head">
        <span className="saom-eyebrow">Autonomy</span>
        <h2 className="saom-section-title">Control, handed over gradually — never all at once.</h2>
      </div>

      <motion.div
        className="saom-autonomy-track"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-20% 0px" }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          className="saom-autonomy-fill"
          initial={{ width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
        />
      </motion.div>

      <div className="saom-autonomy-grid">
        {autonomySpectrum.map((stage, i) => (
          <motion.div
            className={`saom-autonomy-card${i === autonomySpectrum.length - 1 ? " is-active" : ""}`}
            key={stage.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.55, delay: 0.25 + i * 0.12, ease: EASE }}
          >
            <div className="saom-autonomy-label">{stage.label}</div>
            <p className="saom-autonomy-desc">{stage.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
