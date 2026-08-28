import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import SignalCore from "./SignalCore";
import { heroCopy } from "../../data/landingData";

const EASE = [0.16, 1, 0.3, 1];

const lineReveal = {
  hidden: { y: "115%" },
  show: (i) => ({
    y: "0%",
    transition: {
      duration: 0.85,
      ease: EASE,
      delay: 0.55 + i * 0.11,
    },
  }),
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 16,
  },

  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE,
      delay,
    },
  }),
};

export default function Hero() {
  return (
    <section className="saom-hero" id="top">
      {/* HERO CONTENT */}
      <div className="saom-hero-grid">

        {/* LEFT */}
        <div className="saom-hero-copy">
          <motion.div
            className="saom-hero-badge"
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={0.15}
          >
            <span className="dot" />
            <span className="saom-eyebrow">
              {heroCopy.eyebrow}
            </span>
          </motion.div>

          <h1 className="saom-hero-headline">
            {heroCopy.headlineLines.map((line, i) => (
              <span className="line" key={line}>
                <motion.span
                  custom={i}
                  initial="hidden"
                  animate="show"
                  variants={lineReveal}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="saom-hero-desc"
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={0.95}
          >
            {heroCopy.description}
          </motion.p>

          <motion.div
            className="saom-hero-actions"
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={1.1}
          >
            <motion.a
              href="#contact"
              className="saom-btn saom-btn-primary"
              data-cursor="interactive"
              initial="rest"
              animate="rest"
              whileHover="hover"
            >
              {heroCopy.primaryCta}

              <motion.span
                className="saom-btn-icon"
                variants={{
                  rest: { x: 0 },
                  hover: { x: 3 },
                }}
                transition={{
                  duration: 0.25,
                  ease: EASE,
                }}
              >
                <ArrowUpRight size={15} />
              </motion.span>
            </motion.a>

            <motion.a
              href="#pipeline"
              className="saom-secondary-link"
              data-cursor="interactive"
              initial="rest"
              animate="rest"
              whileHover="hover"
            >
              {heroCopy.secondaryCta}

              <motion.span
                className="saom-btn-icon"
                variants={{
                  rest: { x: 0 },
                  hover: { x: 3 },
                }}
                transition={{
                  duration: 0.25,
                  ease: EASE,
                }}
              >
                <ChevronRight size={15} />
              </motion.span>
            </motion.a>
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div
          className="saom-hero-visual"
          initial={{
            opacity: 0,
            scale: 0.92,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
            ease: EASE,
            delay: 0.55,
          }}
        >
          <SignalCore />
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        className="saom-scroll-cue"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
          delay: 1.5,
        }}
      >
        <span className="saom-scroll-cue-line" />
        SCROLL TO EXPLORE
      </motion.div>
    </section>
  );
}