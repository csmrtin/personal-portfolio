"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { skillsData } from "../utils/data";

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      gsap.fromTo(".feature-item-title",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );

      gsap.fromTo(".feature-item",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-[80vh] flex items-center justify-center bg-background py-32 relative z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="mb-20 text-center px-6">
          <h2 className="text-sm font-mono text-blue-500 tracking-widest uppercase mb-4 feature-item-title">My Strengths</h2>
          <h3 className="text-4xl md:text-6xl font-bold feature-item-title">Programming Languages</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {skillsData.map((skill, i) => (
            <div
              key={i}
              className="feature-item bg-neutral-900 border border-neutral-800 rounded-2xl p-4 md:p-8 flex items-center justify-center text-sm sm:text-base md:text-xl font-medium hover:bg-neutral-800 hover:border-blue-500/50 transition-all duration-300 cursor-default"
            >
              <span className="whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-br from-white to-neutral-500">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
