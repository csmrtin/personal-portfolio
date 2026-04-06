"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { projectsData } from "../utils/data";

export default function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      const container = scrollRef.current;
      if (!container) return;

      const sections = gsap.utils.toArray(".panel");

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          start: "top top",
          end: () => "+=" + container.offsetWidth,
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="h-screen w-full overflow-hidden bg-neutral-950 text-white relative z-20"
    >
      <div className="absolute top-12 left-12 z-30 pointer-events-none mix-blend-difference">
        <h2 className="text-2xl font-bold uppercase tracking-widest">Selected Projects</h2>
      </div>

      <div
        className="flex h-full"
        style={{ width: `${projectsData.length * 100}vw` }}
        ref={scrollRef}
      >
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="panel w-screen h-full flex flex-col justify-center items-center p-8 lg:p-24"
          >
            <div
              className="w-full max-w-5xl h-[70vh] rounded-3xl flex flex-col justify-between p-12 md:p-16 relative overflow-hidden group shadow-xl border border-white/20"
              style={{ backgroundColor: project.color }}
            >
              {/* Abstract decorative background element */}
              <div className="absolute top-0 right-0 w-[80vh] h-[80vh] bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/4 group-hover:scale-110 transition-transform duration-1000 ease-in-out" />

              <div className="relative z-10">
                <h3 className="text-sm md:text-base font-semibold tracking-widest opacity-90 uppercase bg-black/10 border border-white/20 inline-block px-5 py-2.5 rounded-2xl mb-8 backdrop-blur-md">
                  {project.role}
                </h3>
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-4">
                  {project.title}
                </h2>
              </div>

              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                <p className="text-xl md:text-2xl font-light max-w-xl text-white/95 leading-relaxed">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  target={project.link !== '#' ? "_blank" : undefined}
                  rel={project.link !== '#' ? "noopener noreferrer" : undefined}
                  className="whitespace-nowrap px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-widest rounded-2xl border border-white/30 backdrop-blur-md hover:scale-105 transition-all duration-300 inline-block text-center"
                >
                  View Case Study
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
