"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      // Intro animation
      gsap.from(".hero-text", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out"
      });

      // Scroll out animation
      gsap.to(".hero-content", {
        y: -150,
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom center",
          scrub: true,
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="h-screen w-full flex flex-col items-center justify-center relative bg-background px-4">
      <div className="hero-content text-center z-10 w-full max-w-5xl">
        <h2 className="hero-text text-xl md:text-2xl text-blue-500 font-medium tracking-widest mb-4">
          Hello I'm Csizmadia Martin
        </h2>
        <h1 className="hero-text text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 leading-none">
          FULLSTACK<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">
            DEVELOPER
          </span>
        </h1>
        <p className="hero-text text-xl md:text-2xl text-neutral-400 font-light max-w-2xl mx-auto mt-8">
          Crafting exceptional digital experiences from frontend to backend with precision and fluid animations.
        </p>
      </div>

      <div className="hero-text absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-50">
        <span className="text-xs mb-2 uppercase tracking-widest font-mono">Scroll</span>
        <ArrowDown size={24} />
      </div>
    </section>
  );
}
