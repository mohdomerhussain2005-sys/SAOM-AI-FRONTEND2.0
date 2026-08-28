import { motion } from "framer-motion";
import { School, Building2, Microscope, Globe2 } from "lucide-react";
import { trustedOrganizations } from "../../data/showcaseData";

const ICONS = {
  education: School,
  enterprise: Building2,
  research: Microscope,
  mission: Globe2,
};

const EASE = [0.16, 1, 0.3, 1];

export default function TrustedSection() {
  return (
    <section className="sc-section sc-trusted" id="about">
      <div className="sc-section-head">
        <span className="eyebrow">Trusted for a more secure tomorrow</span>
      </div>

      <div className="sc-trusted-grid">
        {trustedOrganizations.map((org, i) => {
          const Icon = ICONS[org.id];
          return (
            <motion.div
              className="sc-trusted-item"
              key={org.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
            >
              <span className="sc-trusted-icon">
                <Icon size={17} strokeWidth={1.8} />
              </span>
              <div>
                <p className="sc-trusted-title">{org.title}</p>
                <p className="sc-trusted-desc">{org.description}</p>
              </div>
            </motion.div>
          );
        })}

        <motion.div
          className="sc-trusted-sign"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
        >
          <div className="sc-trusted-sign-word">SAOM-AI</div>
          <div className="sc-trusted-sign-lines">
            INTELLIGENCE TODAY.
            <br />
            SAFETY TOMORROW.
          </div>
          <div className="sc-trusted-sign-rule" />
        </motion.div>
      </div>
    </section>
  );
}
