import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X, ShieldHalf } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { navLinks } from "../../data/showcaseData";

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseNavbar() {
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 24,
      end: 99999,
      onUpdate: (self) => setIsScrolled(self.scroll() > 24),
    });
    return () => trigger.kill();
  }, []);

  return (
    <>
      <motion.header
        ref={navRef}
        className={`sc-navbar${isScrolled ? " is-scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="sc-navbar-inner">
          <div className="sc-brand">
            <span className="sc-logo">
              <ShieldHalf size={17} strokeWidth={2.4} />
            </span>
            <span className="sc-wordmark">SAOM-AI</span>
            <span className="sc-tagline">Detect &bull; Analyze &bull; Defend</span>
          </div>

          <ul className="sc-nav-links">
            {navLinks.map((link) => (
              <li key={link.label} style={{ position: "relative" }}>
                <a
                  href={link.href}
                  className={`sc-nav-link${activeLink === link.label ? " is-active" : ""}`}
                  onClick={() => setActiveLink(link.label)}
                >
                  {link.label}
                  {activeLink === link.label && (
                    <motion.span className="sc-nav-underline" layoutId="sc-nav-underline" transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="sc-nav-right">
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
                transition={{ duration: 0.25 }}
              >
                <ArrowRight size={15} />
              </motion.span>
            </motion.a>
            <button
              type="button"
              className="sc-mobile-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="sc-mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
          >
            <div className="sc-mobile-menu-inner">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`sc-mobile-link${activeLink === link.label ? " is-active" : ""}`}
                  onClick={() => {
                    setActiveLink(link.label);
                    setMenuOpen(false);
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a href="#get-started" className="sc-btn sc-btn-primary" style={{ marginTop: 16, justifyContent: "center" }}>
                Get Started
                <ArrowRight size={15} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
