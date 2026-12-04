"use client";

import React, { useState } from "react";
import {
  Globe,
  Mail,
  Phone,
  Send,
  X,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";
import { TEAM_MEMBERS, TeamMember } from "@/data/siteData";

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section
      id="team"
      className="py-16 sm:py-24 px-4 sm:px-8 bg-[#0b0f17] border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block px-4 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-[#e2c785]">
            تیم تخصصی آریانیل
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
            مدیریت و متخصصان مجموعه
          </h2>
          <p className="text-sm text-slate-400">
            برای مشاهده مشخصات کامل و راه‌های ارتباطی هر عضو، روی پروفایل کلیک
            کنید.
          </p>
        </div>

        {/* 4 Circular Profile Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => {
            const isBronze = member.accent === "bronze";

            return (
              <div
                key={member.id}
                onClick={() => setSelectedMember(member)}
                className={`group rounded-3xl p-6 bg-[#111827]/75 border border-white/10 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 shadow-xl text-center flex flex-col items-center justify-between gap-4 ${
                  isBronze
                    ? "hover:border-[#c5a059]/60 hover:shadow-[0_12px_32px_-8px_rgba(197,160,89,0.2)]"
                    : "hover:border-cyan-400/60 hover:shadow-[0_12px_32px_-8px_rgba(6,182,212,0.2)]"
                }`}
              >
                <div className="flex flex-col items-center gap-4">
                  {/* Circular Framed Photo */}
                  <div
                    className={`relative w-28 h-28 rounded-full p-1 border-2 transition-transform duration-300 group-hover:scale-105 ${
                      isBronze
                        ? "border-[#c5a059]/70 shadow-[0_0_24px_rgba(197,160,89,0.2)]"
                        : "border-cyan-400/70 shadow-[0_0_24px_rgba(6,182,212,0.2)]"
                    }`}
                  >
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-full h-full rounded-full object-cover bg-slate-900"
                    />
                  </div>

                  {/* Role Badge */}
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold border ${
                      isBronze
                        ? "bg-[#c5a059]/10 border-[#c5a059]/30 text-[#e2c785]"
                        : "bg-cyan-500/10 border-cyan-500/30 text-cyan-300"
                    }`}
                  >
                    {member.role}
                  </span>

                  {/* Name & Specialty */}
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-300">
                      {member.specialty}
                    </p>
                  </div>

                  {/* Short Bio */}
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold pt-2 ${
                    isBronze ? "text-[#e2c785]" : "text-cyan-400"
                  }`}
                >
                  <span>مشاهده مشخصات</span>
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* In-Page Profile Detail Modal */}
      {selectedMember && (
        <div
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#0b0f17] border border-white/15 shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="relative px-6 pt-8 pb-6 bg-gradient-to-b from-white/[0.04] to-transparent border-b border-white/10 text-center">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 left-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>

              <div
                className={`mx-auto w-24 h-24 rounded-full p-1 border-2 mb-3 ${
                  selectedMember.accent === "bronze"
                    ? "border-[#c5a059]/80 shadow-[0_0_24px_rgba(197,160,89,0.25)]"
                    : "border-cyan-400/80 shadow-[0_0_24px_rgba(6,182,212,0.25)]"
                }`}
              >
                <img
                  src={selectedMember.avatar}
                  alt={selectedMember.name}
                  className="w-full h-full rounded-full object-cover bg-slate-900"
                />
              </div>

              <span
                className={`inline-block px-3 py-0.5 rounded-full text-[11px] font-semibold border mb-2 ${
                  selectedMember.accent === "bronze"
                    ? "bg-[#c5a059]/10 border-[#c5a059]/30 text-[#e2c785]"
                    : "bg-cyan-500/10 border-cyan-500/30 text-cyan-300"
                }`}
              >
                {selectedMember.role}
              </span>

              <h3 className="text-xl font-extrabold text-white">
                {selectedMember.name}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                {selectedMember.specialty}
              </p>
            </div>

            {/* Modal Body: Bio + Clickable Contact Links */}
            <div className="p-6 space-y-5 max-h-[65vh] overflow-y-auto">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-center">
                {selectedMember.bio}
              </p>

              <div className="space-y-2.5">
                {selectedMember.contacts.website && (
                  <a
                    href={selectedMember.contacts.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 hover:bg-white/[0.07] transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="text-xs text-slate-400">وب‌سایت</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white group-hover:text-cyan-300">
                      <span dir="ltr">{selectedMember.contacts.website}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </div>
                  </a>
                )}

                {selectedMember.contacts.github && (
                  <a
                    href={selectedMember.contacts.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-white/30 hover:bg-white/[0.07] transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <svg
                        className="w-4 h-4 text-slate-200 shrink-0"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      <span className="text-xs text-slate-400">گیت‌هاب</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white group-hover:text-slate-200">
                      <span dir="ltr">
                        {selectedMember.contacts.github.replace("https://github.com/", "")}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </div>
                  </a>
                )}

                {selectedMember.contacts.email && (
                  <a
                    href={`mailto:${selectedMember.contacts.email}`}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#c5a059]/50 hover:bg-white/[0.07] transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#e2c785] shrink-0" />
                      <span className="text-xs text-slate-400">ایمیل</span>
                    </div>
                    <span
                      dir="ltr"
                      className="text-xs sm:text-sm font-medium text-white group-hover:text-[#e2c785]"
                    >
                      {selectedMember.contacts.email}
                    </span>
                  </a>
                )}

                {selectedMember.contacts.phone && (
                  selectedMember.contacts.phone.includes("*") ? (
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-[#e2c785] shrink-0" />
                        <span className="text-xs text-slate-400">تلفن</span>
                      </div>
                      <span dir="ltr" className="text-xs sm:text-sm font-medium text-slate-300">
                        {selectedMember.contacts.phone}
                      </span>
                    </div>
                  ) : (
                    <a
                      href={`tel:${selectedMember.contacts.phone}`}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#c5a059]/50 hover:bg-white/[0.07] transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-[#e2c785] shrink-0" />
                        <span className="text-xs text-slate-400">تلفن</span>
                      </div>
                      <span
                        dir="ltr"
                        className="text-xs sm:text-sm font-medium text-white group-hover:text-[#e2c785]"
                      >
                        {selectedMember.contacts.phone}
                      </span>
                    </a>
                  )
                )}

                {selectedMember.contacts.telegram && (
                  selectedMember.contacts.telegram.includes("*") ? (
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                      <div className="flex items-center gap-3">
                        <Send className="w-4 h-4 text-sky-400 shrink-0" />
                        <span className="text-xs text-slate-400">تلگرام</span>
                      </div>
                      <span dir="ltr" className="text-xs sm:text-sm font-medium text-slate-300">
                        {selectedMember.contacts.telegram}
                      </span>
                    </div>
                  ) : (
                    <a
                      href={selectedMember.contacts.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-sky-400/50 hover:bg-white/[0.07] transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <Send className="w-4 h-4 text-sky-400 shrink-0" />
                        <span className="text-xs text-slate-400">تلگرام</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white group-hover:text-sky-300">
                        <span dir="ltr">
                          @{selectedMember.contacts.telegram.replace("https://t.me/", "")}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                      </div>
                    </a>
                  )
                )}

                {selectedMember.contacts.linkedin && (
                  <a
                    href={selectedMember.contacts.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-blue-400/50 hover:bg-white/[0.07] transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <svg
                        className="w-4 h-4 text-blue-400 shrink-0"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                      <span className="text-xs text-slate-400">لینکدین</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white group-hover:text-blue-300">
                      <span>مشاهده پروفایل</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </div>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
