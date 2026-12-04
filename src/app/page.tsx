"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroBlogSection from "@/components/HeroBlogSection";
import BlogSection from "@/components/BlogSection";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import ContactHubSection from "@/components/ContactHubSection";

const SECTION_IDS = [
  { id: "hero", label: "خانه" },
  { id: "blog", label: "وبلاگ" },
  { id: "services", label: "خدمات" },
  { id: "team", label: "تیم ما" },
  { id: "contact", label: "تماس با ما" },
];

function SectionReveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);

  const smoothScrollToElement = useCallback((target: HTMLElement) => {
    const container = containerRef.current;
    if (!container) return;

    const startTop = container.scrollTop;
    const targetTop = target.offsetTop - 64; // account for fixed header
    const distance = targetTop - startTop;
    const duration = 680;
    let startTime: number | null = null;

    isAnimatingRef.current = true;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      container.scrollTop = startTop + distance * easeOutCubic(progress);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          isAnimatingRef.current = false;
        }, 80);
      }
    };

    requestAnimationFrame(step);
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        smoothScrollToElement(el);
      }
    },
    [smoothScrollToElement]
  );

  // Track active section with IntersectionObserver
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sections = SECTION_IDS.map((s) =>
      document.getElementById(s.id)
    ).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.indexOf(entry.target as HTMLElement);
            if (idx !== -1) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        root: container,
        threshold: 0.45,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Silky-smooth wheel navigation between sections on desktop
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return;
      // Don't hijack scroll if a modal is open
      if (document.querySelector(".fixed.inset-0.z-50")) return;
      if (Math.abs(e.deltaY) < 12) return;

      e.preventDefault();
      if (isAnimatingRef.current) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const nextIdx = Math.max(
        0,
        Math.min(SECTION_IDS.length - 1, activeIndex + direction)
      );

      if (nextIdx !== activeIndex) {
        const nextEl = document.getElementById(SECTION_IDS[nextIdx].id);
        if (nextEl) {
          smoothScrollToElement(nextEl);
        }
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [activeIndex, smoothScrollToElement]);

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100">
      <Navbar onNavigate={scrollToSection} />

      {/* Side Section Indicator Dots (Desktop) */}
      <div className="hidden lg:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3.5">
        {SECTION_IDS.map((sec, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-label={sec.label}
              className="group relative flex items-center justify-center p-1 cursor-pointer"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-2 h-7 bg-gradient-to-b from-[#e2c785] to-cyan-400 shadow-[0_0_12px_rgba(197,160,89,0.6)]"
                    : "w-2 h-2 bg-white/25 group-hover:bg-white/60"
                }`}
              />
              <span className="absolute left-7 px-2.5 py-1 rounded-full bg-[#0b0f17]/90 border border-white/10 text-[11px] text-slate-200 whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none">
                {sec.label}
              </span>
            </button>
          );
        })}
      </div>

      <main ref={containerRef} className="snap-container pt-16">
        <div className="snap-section">
          <SectionReveal>
            <HeroBlogSection onNavigate={scrollToSection} />
          </SectionReveal>
        </div>
        <div className="snap-section">
          <SectionReveal>
            <BlogSection />
          </SectionReveal>
        </div>
        <div className="snap-section">
          <SectionReveal>
            <ServicesSection />
          </SectionReveal>
        </div>
        <div className="snap-section">
          <SectionReveal>
            <TeamSection />
          </SectionReveal>
        </div>
        <div className="snap-section">
          <SectionReveal>
            <ContactHubSection />
          </SectionReveal>
        </div>
      </main>
    </div>
  );
}
