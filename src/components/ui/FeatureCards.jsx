import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featureCards } from "../../data/showcaseData";

const EASE = [0.16, 1, 0.3, 1];

function FeatureCard({ feature, index }) {
  const Icon = feature.icon;
  return (
    <motion.div
      className="sc-feature-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
      whileHover="hover"
      animate="rest"
      variants={{
        rest: { y: 0, borderColor: "var(--border)" },
        hover: { y: -6, borderColor: "var(--border-hover)" },
      }}
    >
      <div className="sc-feature-top">
        <motion.span
          className="sc-feature-icon"
          variants={{ rest: { rotate: 0, scale: 1 }, hover: { rotate: -6, scale: 1.06 } }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <Icon size={19} strokeWidth={2} />
        </motion.span>
        <motion.span
          className="sc-feature-arrow"
          variants={{ rest: { x: 0, y: 0, opacity: 0.6 }, hover: { x: 3, y: -3, opacity: 1 } }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <ArrowUpRight size={16} />
        </motion.span>
      </div>
      <h3 className="sc-feature-title">{feature.title}</h3>
      <p className="sc-feature-desc">{feature.description}</p>
    </motion.div>
  );
}

export default function FeatureCards() {
  return (
    <section className="sc-section" id="features">
      <div className="sc-section-head">
        <span className="eyebrow">Capabilities</span>
        <h2 className="sc-section-title">Built for autonomous defense</h2>
      </div>
      <div className="sc-feature-grid">
        {featureCards.map((feature, i) => (
          <FeatureCard key={feature.id} feature={feature} index={i} />
        ))}
      </div>
    </section>
  );
}
