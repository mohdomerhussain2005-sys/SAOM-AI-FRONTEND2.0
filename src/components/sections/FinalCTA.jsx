import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

export default function FinalCTA() {
  return (
    <section className="saom-section saom-final" id="contact">
      <motion.h2
        className="saom-final-text"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        Your security shouldn't sleep. Now it doesn't have to.
      </motion.h2>

      <motion.div
        className="saom-final-actions"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
      >
        <motion.a
          href="mailto:hello@saom-ai.example"
          className="saom-btn saom-btn-primary"
          data-cursor="interactive"
          whileHover="hover"
          initial="rest"
          animate="rest"
        >
          Request Access
          <motion.span className="saom-btn-icon" variants={{ rest: { x: 0 }, hover: { x: 3 } }} transition={{ duration: 0.25 }}>
            <ArrowUpRight size={15} />
          </motion.span>
        </motion.a>
        <a href="#pipeline" className="saom-btn saom-btn-ghost" data-cursor="interactive">
          Explore the Platform
        </a>
      </motion.div>
    </section>
  );
}
