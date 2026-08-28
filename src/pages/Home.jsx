// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import ShowcaseNavbar from "../components/ui/ShowcaseNavbar";
// import HeroSection from "../components/ui/HeroSection";
// import MetricsStrip from "../components/ui/MetricsStrip";
// import FeatureCards from "../components/ui/FeatureCards";
// import TrustedSection from "../components/ui/TrustedSection";
// import "../styles/showcase.css";

// gsap.registerPlugin(ScrollTrigger);

// export default function ShowcaseHome() {
//   const rootRef = useRef(null);

//   useEffect(() => {
//     const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     const ctx = gsap.context(() => {
//       if (reduceMotion) return;

//       // Hero visualization drifts subtly as the page scrolls past it.
//       gsap.to(".sc-hero-right", {
//         yPercent: -8,
//         ease: "none",
//         scrollTrigger: {
//           trigger: ".sc-hero",
//           start: "top top",
//           end: "bottom top",
//           scrub: 0.6,
//         },
//       });

//       // Floating threat cards drift at slightly different rates for depth.
//       gsap.utils.toArray(".sc-threat-card-anchor").forEach((el, i) => {
//         gsap.to(el, {
//           yPercent: (i % 2 === 0 ? -1 : 1) * (10 + i * 4),
//           ease: "none",
//           scrollTrigger: {
//             trigger: ".sc-hero",
//             start: "top top",
//             end: "bottom top",
//             scrub: 0.8,
//           },
//         });
//       });
//     }, rootRef);

//     return () => {
//       ctx.revert();
//       ScrollTrigger.getAll().forEach((st) => st.kill());
//     };
//   }, []);

//   return (
//     <div className="showcase" ref={rootRef}>
//       <div className="showcase-grid-lines" />
//       <div className="showcase-backdrop" />

//       <ShowcaseNavbar />
//       <HeroSection />
//       <MetricsStrip />
//       <FeatureCards />
//       <TrustedSection />

//       <footer className="sc-footer" id="contact">
//         <span>&copy; {new Date().getFullYear()} SAOM-AI. Autonomous Security Operations.</span>
//         <span>Showcase build &mdash; demo data only.</span>
//       </footer>
//     </div>
//   );
// }
import { useRef } from "react";
import Navbar from "../components/navigation/Navbar";
import CustomCursor from "../components/cursor/CustomCursor";
import Hero from "../components/hero/Hero";
import ProblemStatement from "../components/sections/ProblemStatement";
import Pipeline from "../components/sections/Pipeline";
import Autonomy from "../components/sections/Autonomy";
import Visibility from "../components/sections/Visibility";
import FinalCTA from "../components/sections/FinalCTA";
// import "../styles/landing.css";
import "../App.css";
export default function SaomLanding() {
  const rootRef = useRef(null);

  return (
    <div className="saom" ref={rootRef}>
      <div className="saom-backdrop" />
      <CustomCursor rootRef={rootRef} />

      <Navbar />
      <Hero />
      <ProblemStatement />
      <Pipeline />
      <Autonomy />
      <Visibility />
      <FinalCTA />

      <footer className="saom-footer">
        <span>&copy; {new Date().getFullYear()} SAOM-AI</span>
        <span>Autonomous Security Operations &mdash; showcase build, demo data only.</span>
      </footer>
    </div>
  );
}
