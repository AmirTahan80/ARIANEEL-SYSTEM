"use client";

import React, { useState } from "react";
import { Phone, Menu, X, Lock } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import StaffPortalModal from "@/components/StaffPortalModal";

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { id: "hero", label: "خانه" },
  { id: "blog", label: "وبلاگ" },
  { id: "services", label: "خدمات" },
  { id: "team", label: "تیم ما" },
  { id: "contact", label: "تماس با ما" },
];

export default function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [staffOpen, setStaffOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 w-full bg-[#0b0f17]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo & Name */}
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <BrandLogo />
            <div className="text-right">
              <span className="block text-sm sm:text-base font-extrabold text-white tracking-tight">
                گروه توسعه آریانیل
              </span>
              <span className="block text-[10px] text-[#e2c785]/80 tracking-wider">
                ARIANEEL GROUP
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="hover:text-[#e2c785] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions: Staff Login + Contact CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStaffOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.05] border border-white/15 text-slate-200 text-xs font-medium hover:border-[#c5a059]/60 hover:text-[#e2c785] transition-all cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>ورود پرسنل</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 rounded-full bg-gradient-to-l from-[#e2c785] to-[#c5a059] text-[#0b0f17] text-xs sm:text-sm font-bold hover:shadow-[0_0_20px_rgba(197,160,89,0.4)] active:scale-95 transition-all cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>تماس با ما</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="منوی موبایل"
              className="md:hidden p-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200 hover:text-[#e2c785] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[#0e131f]/95 backdrop-blur-xl border-t border-white/10 px-4 py-4 space-y-1.5">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="w-full text-right px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/[0.06] hover:text-[#e2c785] transition-colors cursor-pointer block"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setStaffOpen(true);
              }}
              className="w-full text-right px-4 py-3 rounded-xl text-sm font-medium text-[#e2c785] bg-[#c5a059]/10 border border-[#c5a059]/30 transition-colors cursor-pointer flex items-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>ورود پرسنل</span>
            </button>
          </div>
        )}
      </header>

      <StaffPortalModal open={staffOpen} onClose={() => setStaffOpen(false)} />
    </>
  );
}
