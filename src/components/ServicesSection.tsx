"use client";

import React, { useState } from "react";
import {
  Compass,
  Fan,
  Code2,
  TrendingUp,
  X,
  CheckCircle2,
} from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/siteData";
import RequestForm from "@/components/RequestForm";

const ICON_MAP = {
  Compass,
  Fan,
  Code2,
  TrendingUp,
};

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  return (
    <section
      id="services"
      className="py-16 sm:py-24 px-4 sm:px-8 bg-[#0e131f] border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block px-4 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-cyan-400">
            خدمات تخصصی
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
            حوزه‌های فعالیت گروه توسعه آریانیل
          </h2>
          <p className="text-sm text-slate-400">
            برای مشاهده جزئیات و ثبت درخواست در هر بخش، روی کارت مورد نظر کلیک
            کنید.
          </p>
        </div>

        {/* 4-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const isBronze = service.accent === "bronze";

            return (
              <div
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`group rounded-3xl p-6 bg-[#111827]/80 border border-white/10 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col justify-between gap-6 ${
                  isBronze
                    ? "hover:border-[#c5a059]/60 hover:shadow-[0_12px_32px_-8px_rgba(197,160,89,0.2)]"
                    : "hover:border-cyan-400/60 hover:shadow-[0_12px_32px_-8px_rgba(6,182,212,0.2)]"
                }`}
              >
                <div className="space-y-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110 ${
                      isBronze
                        ? "bg-[#c5a059]/10 border-[#c5a059]/30 text-[#e2c785]"
                        : "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {service.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedService(service);
                  }}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isBronze
                      ? "bg-[#c5a059]/15 text-[#e2c785] border border-[#c5a059]/30 group-hover:bg-[#c5a059] group-hover:text-[#0b0f17]"
                      : "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 group-hover:bg-cyan-400 group-hover:text-[#0b0f17]"
                  }`}
                >
                  ثبت درخواست
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Service Modal */}
      {selectedService && (
        <div
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-[#0b0f17] border border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.03]">
              <h3 className="text-lg font-bold text-white">
                {selectedService.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedService.description}
              </p>

              <ul className="space-y-2">
                {selectedService.features.map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-xs text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#c5a059] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/10">
                <RequestForm
                  defaultCategory={selectedService.title}
                  showCategorySelect={false}
                  compact={true}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
