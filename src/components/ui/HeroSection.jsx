import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import CyberGlobe from "./CyberGlobe";
import ThreatCard from "./ThreatCard";
import { threatCards } from "../../data/showcaseData";

const EASE = [0.16, 1, 0.3, 1];

const lineVariants = {
  hidden: { y: "110%" },
  show: (i) => ({
    y: "0%",
    transition: { duration: 0.75, ease: EASE, delay: 0.5 + i * 0.12 },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, delay },
  }),
};

export default function HeroSection() {
  return (
    <section className="sc-hero" id="home">
      <div className="sc-hero-left">
        <motion.div className="sc-badge" initial="hidden" animate="show" variants={fadeUp} custom={0.15}>
          <span className="sc-badge-dot" />
          <span className="eyebrow" style={{ color: "var(--text-primary)" }}>
            AI-POWERED CYBER DEFENSE
          </span>
        </motion.div>

        <h1 className="sc-headline">
          <span className="sc-headline-line">
            <motion.span style={{ display: "inline-block" }} custom={0} initial="hidden" animate="show" variants={lineVariants}>
              Smarter
            </motion.span>
          </span>
          <span className="sc-headline-line">
            <motion.span style={{ display: "inline-block" }} custom={1} initial="hidden" animate="show" variants={lineVariants}>
              Threat Detection.
            </motion.span>
          </span>
          <span className="sc-headline-line">
            <motion.span
              className="sc-headline-accent"
              style={{ display: "inline-block" }}
              custom={2}
              initial="hidden"
              animate="show"
              variants={lineVariants}
            >
              A Safer Tomorrow.
            </motion.span>
          </span>
        </h1>

        <motion.p className="sc-description" initial="hidden" animate="show" variants={fadeUp} custom={1.0}>
          SAOM-AI is an Autonomous AI Security Operations platform that detects, analyzes, and responds to
          cyber threats in real time — because your security never sleeps.
        </motion.p>

        <motion.div className="sc-hero-actions" initial="hidden" animate="show" variants={fadeUp} custom={1.15}>
          <motion.a
            href="#get-started"
            className="sc-btn sc-btn-primary"
            whileHover="hover"
            initial="rest"
            animate="rest"
          >
            Get Started
            <motion.span
              className="sc-btn-icon"
              variants={{ rest: { x: 0 }, hover: { x: 4 } }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <ArrowRight size={16} />
            </motion.span>
          </motion.a>

          <motion.a href="#demo" className="sc-btn sc-btn-secondary" whileHover="hover" initial="rest" animate="rest">
            <motion.span
              className="sc-btn-icon"
              variants={{ rest: { scale: 1 }, hover: { scale: 1.15 } }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <Play size={14} fill="currentColor" />
            </motion.span>
            Watch Demo
          </motion.a>
        </motion.div>
      </div>

      <div className="sc-hero-right">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
          style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}
        >
          <CyberGlobe />
          {threatCards.map((card, i) => (
            <ThreatCard key={card.id} card={card} index={i} />
          ))}
          <div className="sc-side-label">
            GLOBAL THREATS.
            <br />
            REAL-TIME INTELLIGENCE.
            <div className="sc-side-label-rule" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
