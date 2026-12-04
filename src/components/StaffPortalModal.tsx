"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  Lock,
  LogOut,
  User,
  Building2,
  Phone,
  Mail,
  Paperclip,
  Filter,
  Inbox,
} from "lucide-react";
import { REQUEST_CATEGORIES } from "@/components/RequestForm";

interface StoredRequest {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  category: string;
  clientType: "personal" | "company";
  companyName: string | null;
  registrationNumber: string | null;
  description: string;
  attachmentName: string | null;
  routedTo: { staffName: string; staffEmail: string };
  createdAt: string;
}

interface StaffPortalModalProps {
  open: boolean;
  onClose: () => void;
}

interface StaffAccount {
  username: string;
  password: string;
  fullName: string;
  role: string;
}

const STAFF_ACCOUNTS: StaffAccount[] = [
  { username: "3368", password: "9988", fullName: "امیر طهان", role: "توسعه‌دهنده ارشد" },
  { username: "3342", password: "4488", fullName: "محمد طهان", role: "مدیر عامل" },
  { username: "3352", password: "7755", fullName: "افسانه طهان", role: "مهندس معمار" },
  { username: "3322", password: "5566", fullName: "بهنوش اکبری", role: "مارکتینگ و PM" },
];

export default function StaffPortalModal({
  open,
  onClose,
}: StaffPortalModalProps) {
  const [currentStaff, setCurrentStaff] = useState<StaffAccount | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  const [requests, setRequests] = useState<StoredRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("همه");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedUser = sessionStorage.getItem("arianeel_staff_user");
      if (savedUser) {
        const found = STAFF_ACCOUNTS.find((s) => s.username === savedUser);
        if (found) setCurrentStaff(found);
      }
    }
  }, []);

  useEffect(() => {
    if (open && currentStaff) {
      fetchRequests();
    }
  }, [open, currentStaff]);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/request");
      const data = await res.json();
      if (data.ok && Array.isArray(data.requests)) {
        setRequests(data.requests);
      }
    } catch {
      // ignore fetch error
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const matched = STAFF_ACCOUNTS.find(
      (s) => s.username === username.trim() && s.password === password.trim()
    );
    if (matched) {
      setCurrentStaff(matched);
      sessionStorage.setItem("arianeel_staff_user", matched.username);
      setUsername("");
      setPassword("");
    } else {
      setLoginError("نام کاربری یا رمز عبور اشتباه است.");
    }
  };

  const handleLogout = () => {
    setCurrentStaff(null);
    sessionStorage.removeItem("arianeel_staff_user");
  };

  if (!open) return null;

  const isLoggedIn = Boolean(currentStaff);

  const filteredRequests =
    selectedCategory === "همه"
      ? requests
      : requests.filter((r) => r.category === selectedCategory);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${
          isLoggedIn ? "max-w-4xl" : "max-w-md"
        } rounded-3xl bg-[#0b0f17] border border-white/15 shadow-2xl overflow-hidden transition-all`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.03]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#c5a059]/15 border border-[#c5a059]/40 flex items-center justify-center text-[#e2c785]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {currentStaff
                  ? `خوش آمدید، ${currentStaff.fullName}`
                  : "ورود پرسنل"}
              </h3>
              <p className="text-[11px] text-slate-400">
                {currentStaff
                  ? `${currentStaff.role} • پنل درخواست‌ها`
                  : "گروه توسعه آریانیل"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isLoggedIn && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>خروج</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="بستن"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {!isLoggedIn ? (
          <form onSubmit={handleLogin} className="p-6 space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                نام کاربری
              </label>
              <input
                type="text"
                required
                dir="ltr"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white text-right placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                رمز عبور
              </label>
              <input
                type="password"
                required
                dir="ltr"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white text-right placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3.5 py-2">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-l from-[#e2c785] to-[#c5a059] text-[#0b0f17] text-sm font-bold hover:shadow-[0_0_20px_rgba(197,160,89,0.4)] transition-all cursor-pointer"
            >
              ورود به پنل پرسنل
            </button>
          </form>
        ) : (
          <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Filter className="w-4 h-4 text-[#c5a059]" />
                <span>فیلتر بر اساس دسته‌بندی خدمات:</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {["همه", ...REQUEST_CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-[#c5a059] text-[#0b0f17] border-[#c5a059] font-bold"
                        : "bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Requests List */}
            {loading ? (
              <div className="py-12 text-center text-sm text-slate-400">
                در حال بارگذاری درخواست‌ها...
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="py-12 text-center space-y-2 text-slate-400">
                <Inbox className="w-10 h-10 mx-auto opacity-50" />
                <p className="text-sm">
                  هنوز درخواستی در این دسته‌بندی ثبت نشده است.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredRequests.map((req) => (
                  <div
                    key={req.id}
                    className="rounded-2xl p-4 bg-[#111827]/80 border border-white/10 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-white">
                          {req.name}
                        </h4>
                        <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#e2c785]">
                          {req.category}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                          req.clientType === "company"
                            ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300"
                            : "bg-white/[0.05] border-white/10 text-slate-300"
                        }`}
                      >
                        {req.clientType === "company" ? (
                          <>
                            <Building2 className="w-3 h-3" />
                            <span>سازمانی</span>
                          </>
                        ) : (
                          <>
                            <User className="w-3 h-3" />
                            <span>شخصی</span>
                          </>
                        )}
                      </span>
                    </div>

                    {req.clientType === "company" && (
                      <div className="text-[11px] text-cyan-200 bg-cyan-500/[0.06] border border-cyan-500/20 rounded-xl px-3 py-2 flex flex-wrap gap-3">
                        <span>شرکت: {req.companyName}</span>
                        <span>شماره ثبت: {req.registrationNumber}</span>
                      </div>
                    )}

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {req.description}
                    </p>

                    <div className="pt-2 border-t border-white/10 space-y-1.5 text-[11px] text-slate-400">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-[#c5a059]" />
                          <span dir="ltr">{req.phone}</span>
                        </span>
                        {req.email && (
                          <span className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-cyan-400" />
                            <span dir="ltr">{req.email}</span>
                          </span>
                        )}
                      </div>

                      {req.attachmentName && (
                        <div className="flex items-center gap-1.5 text-emerald-300">
                          <Paperclip className="w-3.5 h-3.5" />
                          <span>فایل پیوست: {req.attachmentName}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
