"use client";

import React from "react";
import { ArrowLeft, Sparkles } from "lucide-react";

interface HeroBannerProps {
  onNavigate: (id: string) => void;
}

export default function HeroBlogSection({ onNavigate }: HeroBannerProps) {
  return (
    <section
      id="hero"
      className="relative py-10 sm:py-20 lg:py-24 px-4 sm:px-8 overflow-hidden"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] bg-[#c5a059]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Text Content */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-right">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-[#e2c785]">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>مشهد، ایران</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            گروه توسعه{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#e2c785] via-[#c5a059] to-cyan-400">
              آریانیل
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
            ارائه خدمات تخصصی مهندسی، معماری و تحول دیجیتال در مشهد
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate("services")}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-gradient-to-l from-[#e2c785] to-[#c5a059] text-[#0b0f17] text-sm font-bold hover:shadow-[0_0_24px_rgba(197,160,89,0.4)] active:scale-95 transition-all cursor-pointer"
            >
              <span>مشاهده خدمات</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="px-7 py-3 rounded-full bg-white/[0.05] border border-white/15 text-white text-sm font-medium hover:bg-white/10 hover:border-cyan-400/50 transition-all cursor-pointer"
            >
              ارتباط با ما
            </button>
          </div>
        </div>

        {/* Sleek Architectural Visual */}
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[16/10] bg-slate-900">
            <img
              src="/images/hero-architectural.jpg"
              alt="گروه توسعه آریانیل - معماری و فناوری"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/70 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
