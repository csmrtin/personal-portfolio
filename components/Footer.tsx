"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      gsap.from(".footer-item", {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        }
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={footerRef} className="min-h-screen bg-black flex flex-col items-center justify-center py-24 px-6 text-center relative overflow-hidden z-10">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="footer-item text-5xl md:text-8xl font-black mb-8 tracking-tighter">
          Ready to start<br />a new project?
        </h2>
        <p className="footer-item text-xl md:text-2xl text-neutral-400 mb-16 max-w-2xl mx-auto font-light">
          Open for new opportunities.
        </p>
        <button className="footer-item px-10 py-5 bg-white text-black rounded-full font-bold text-lg hover:scale-110 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300">
          Get in Touch
        </button>
      </div>

      <div className="absolute bottom-12 w-full text-center text-sm text-neutral-600 font-mono feature-item">
        © {new Date().getFullYear()} — Built with Next.js, Tailwind v4 & GSAP
      </div>
    </section>
  );
}
