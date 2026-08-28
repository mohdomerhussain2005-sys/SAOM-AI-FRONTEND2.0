import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "Modern attacks don't wait for a shift change. They move in seconds, while most security operations still run on hours.";

export default function ProblemStatement() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray(".saom-statement-word");
      if (reduceMotion) {
        gsap.set(words, { color: "var(--ink)" });
        return;
      }
      gsap.to(words, {
        color: "var(--ink)",
        stagger: 0.04,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          end: "bottom 55%",
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="saom-section saom-section-tight" ref={sectionRef}>
      <span className="saom-eyebrow">The Problem</span>
      <p className="saom-statement-text" style={{ marginTop: 20 }}>
        {STATEMENT.split(" ").map((word, i) => (
          <span className="saom-statement-word" key={i} style={{ marginRight: "0.28em" }}>
            {word}
          </span>
        ))}
      </p>
    </section>
  );
}
