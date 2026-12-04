"use client";

import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import RequestForm from "@/components/RequestForm";

export default function ContactHubSection() {
  return (
    <section
      id="contact"
      className="pt-16 sm:pt-24 pb-8 px-4 sm:px-8 bg-[#0b0f17]"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="inline-block px-4 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-[#e2c785]">
                تماس با ما
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                راه‌های ارتباطی آریانیل
              </h2>
              <p className="text-sm text-slate-400">
                برای مشاوره و هماهنگی پروژه‌ها می‌توانید مستقیماً با ما در
                تماس باشید.
              </p>
            </div>

            <div className="space-y-3.5">
              <a
                href="tel:09363796401"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#111827]/70 border border-white/10 hover:border-[#c5a059]/50 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#e2c785]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-400">
                    شماره تماس
                  </span>
                  <span
                    dir="ltr"
                    className="block text-base font-bold text-white group-hover:text-[#e2c785] transition-colors"
                  >
                    09363796401
                  </span>
                </div>
              </a>

              <a
                href="mailto:eng.amirtahan@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#111827]/70 border border-white/10 hover:border-cyan-400/50 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-400">ایمیل</span>
                  <span
                    dir="ltr"
                    className="block text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors"
                  >
                    eng.amirtahan@gmail.com
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#111827]/70 border border-white/10">
                <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-slate-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-400">آدرس</span>
                  <span className="block text-base font-bold text-white">
                    مشهد
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Open Request Form (فرم درخواست آزاد) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl p-6 sm:p-8 bg-[#111827]/80 border border-white/10 shadow-2xl">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">
                  فرم درخواست آزاد
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  دسته‌بندی پروژه و نوع درخواست را انتخاب کنید تا به کارشناس
                  مربوطه ارجاع شود.
                </p>
              </div>

              <RequestForm showCategorySelect={true} />
            </div>
          </div>
        </div>

        {/* Minimal Footer */}
        <footer className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-right">
          <div className="flex items-center gap-2.5">
            <BrandLogo size="sm" />
            <span>© ۱۴۰۵ گروه توسعه آریانیل. تمامی حقوق محفوظ است.</span>
          </div>
          <span>مشهد، ایران</span>
        </footer>
      </div>
    </section>
  );
}
