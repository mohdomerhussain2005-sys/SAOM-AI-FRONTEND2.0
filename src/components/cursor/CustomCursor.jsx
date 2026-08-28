import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Renders a two-part cursor (precise dot + lagging ring) and hides the
 * native cursor only where it's safe to do so: pointer-fine devices
 * that haven't requested reduced motion. Falls back to the native
 * cursor everywhere else (touch devices, trackpad-only setups that
 * report coarse pointers, and prefers-reduced-motion).
 */
export default function CustomCursor({ rootRef }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduceMotion || !finePointer) return;

    root.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;

    const moveDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const moveDotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const moveRing = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" });
    const moveRingY = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" });

    const handleMove = (e) => {
      moveDot(e.clientX);
      moveDotY(e.clientY);
      moveRing(e.clientX);
      moveRingY(e.clientY);
    };

    const handleOver = (e) => {
      const inspectTarget = e.target.closest('[data-cursor="inspect"]');
      const interactiveTarget = e.target.closest('a, button, [data-cursor="interactive"]');
      if (inspectTarget) {
        ring.classList.add("is-inspect");
        ring.classList.remove("is-interactive");
      } else if (interactiveTarget) {
        ring.classList.add("is-interactive");
        ring.classList.remove("is-inspect");
      }
    };

    const handleOut = (e) => {
      const leavingInteractive = e.target.closest('a, button, [data-cursor="interactive"], [data-cursor="inspect"]');
      if (leavingInteractive) {
        ring.classList.remove("is-interactive", "is-inspect");
      }
    };

    window.addEventListener("mousemove", handleMove);
    root.addEventListener("mouseover", handleOver);
    root.addEventListener("mouseout", handleOut);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      root.removeEventListener("mouseover", handleOver);
      root.removeEventListener("mouseout", handleOut);
      root.classList.remove("has-custom-cursor");
    };
  }, [rootRef]);

  return (
    <>
      <div className="saom-cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="saom-cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}
