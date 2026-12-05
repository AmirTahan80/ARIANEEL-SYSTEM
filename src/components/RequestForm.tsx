"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  Upload,
  X,
  User,
  Building2,
  Loader2,
} from "lucide-react";

export const REQUEST_CATEGORIES = [
  "معماری ساختمان",
  "مکانیک ساختمان",
  "طراحی و توسعه وب‌سایت",
  "توسعه کسب‌وکار",
  "انتقادات و پیشنهادات",
] as const;

interface RequestFormProps {
  defaultCategory?: string;
  showCategorySelect?: boolean;
  compact?: boolean;
}

export default function RequestForm({
  defaultCategory = "معماری ساختمان",
  showCategorySelect = true,
  compact = false,
}: RequestFormProps) {
  const [clientType, setClientType] = useState<"personal" | "company">(
    "personal"
  );
  const [category, setCategory] = useState(defaultCategory);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    staffName: string;
    staffEmail: string;
    category: string;
    emailSent: boolean;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("category", category);
      fd.append("clientType", clientType);
      fd.append("companyName", companyName);
      fd.append("registrationNumber", registrationNumber);
      fd.append("description", description);
      if (file) {
        fd.append("file", file);
      }

      const res = await fetch("/api/request", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "خطایی رخ داد. لطفاً دوباره تلاش کنید.");
      } else {
        setResult({
          staffName: data.routedTo.staffName,
          staffEmail: data.routedTo.staffEmail,
          category: data.category,
          emailSent: Boolean(data.emailSent),
        });
        setName("");
        setPhone("");
        setEmail("");
        setCompanyName("");
        setRegistrationNumber("");
        setDescription("");
        setFile(null);
      }
    } catch {
      setError("خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="py-8 text-center space-y-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-6">
        <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
        <h4 className="text-base font-bold text-emerald-300">
          درخواست شما با موفقیت ثبت و ارسال شد!
        </h4>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
          درخواست شما در دسته‌بندی{" "}
          <span className="text-white font-semibold">«{result.category}»</span>{" "}
          ثبت و به{" "}
          <span className="text-[#e2c785] font-semibold">
            {result.staffName}
          </span>{" "}
          ارجاع داده شد
          {result.emailSent ? (
            <>
              {" "}
              و ایمیل اطلاع‌رسانی به{" "}
              <span dir="ltr" className="text-cyan-300">
                {result.staffEmail}
              </span>{" "}
              ارسال گردید.
            </>
          ) : (
            "."
          )}
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-2 px-5 py-2 rounded-full bg-white/10 text-xs text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          ارسال درخواست جدید
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Client Type Toggle: Personal vs Company/Organization */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-slate-300">
          نوع درخواست‌کننده
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setClientType("personal")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              clientType === "personal"
                ? "bg-[#c5a059]/15 border-[#c5a059] text-[#e2c785]"
                : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            <User className="w-4 h-4" />
            <span>پروژه شخصی</span>
          </button>
          <button
            type="button"
            onClick={() => setClientType("company")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              clientType === "company"
                ? "bg-cyan-500/15 border-cyan-400 text-cyan-300"
                : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>شرکت / سازمان</span>
          </button>
        </div>
      </div>

      {/* Category Selector */}
      {showCategorySelect && (
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-300">
            دسته‌بندی پروژه / موضوع
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#0e1422] border border-white/10 text-sm text-white focus:outline-none focus:border-[#c5a059]"
          >
            {REQUEST_CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-[#0b0f17] text-white">
                {cat}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Company Fields (Only when Company / Organization is selected) */}
      {clientType === "company" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-3.5 rounded-2xl bg-cyan-500/[0.05] border border-cyan-500/20">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-cyan-200">
              نام شرکت / سازمان *
            </label>
            <input
              type="text"
              required
              placeholder="نام رسمی شرکت یا سازمان"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-cyan-200">
              شماره ثبت *
            </label>
            <input
              type="text"
              required
              dir="ltr"
              placeholder="شماره ثبت شرکت"
              value={registrationNumber}
              onChange={(e) => setRegistrationNumber(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 text-right focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      )}

      {/* Name & Phone (Required) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-300">
            نام و نام خانوادگی *
          </label>
          <input
            type="text"
            required
            placeholder="نام و نام خانوادگی"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-300">
            شماره تماس *
          </label>
          <input
            type="tel"
            required
            dir="ltr"
            placeholder="09363796401"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 text-right focus:outline-none focus:border-[#c5a059]"
          />
        </div>
      </div>

      {/* Email (Optional) */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-slate-300">
          ایمیل <span className="text-slate-500">(اختیاری)</span>
        </label>
        <input
          type="email"
          dir="ltr"
          placeholder="example@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 text-right focus:outline-none focus:border-[#c5a059]"
        />
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-slate-300">
          توضیحات پروژه
        </label>
        <textarea
          rows={compact ? 2 : 3}
          required
          placeholder="توضیحات پروژه یا درخواست خود را بنویسید..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
        />
      </div>

      {/* Optional File Upload */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-slate-300">
          آپلود فایل پروژه <span className="text-slate-500">(اختیاری)</span>
        </label>
        {file ? (
          <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.05] border border-[#c5a059]/40 text-xs text-slate-200">
            <span className="truncate max-w-[80%]">{file.name}</span>
            <button
              type="button"
              onClick={() => setFile(null)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              aria-label="حذف فایل"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] border border-dashed border-white/20 hover:border-[#c5a059]/60 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer">
            <Upload className="w-4 h-4 text-[#c5a059]" />
            <span>انتخاب فایل (PDF، تصویر، نقشه یا فایل فشرده)</span>
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                const selected = e.target.files?.[0] || null;
                setFile(selected);
              }}
            />
          </label>
        )}
      </div>

      {error && (
        <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3.5 py-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 rounded-full bg-gradient-to-l from-[#e2c785] to-[#c5a059] text-[#0b0f17] text-sm font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_24px_rgba(197,160,89,0.4)] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Send className="w-4 h-4" />
        )}
        <span>{loading ? "در حال ارسال..." : "ارسال درخواست"}</span>
      </button>
    </form>
  );
}
