"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import HeroBlogSection from "@/components/HeroBlogSection";
import BlogSection from "@/components/BlogSection";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import ContactHubSection from "@/components/ContactHubSection";

export default function HomePage() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100">
      <Navbar onNavigate={scrollToSection} />
      <main>
        <HeroBlogSection onNavigate={scrollToSection} />
        <BlogSection />
        <ServicesSection />
        <TeamSection />
        <ContactHubSection />
      </main>
    </div>
  );
}
