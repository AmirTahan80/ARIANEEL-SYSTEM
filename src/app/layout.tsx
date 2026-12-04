import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "گروه توسعه آریانیل | معماری، مهندسی و توسعه کسب‌وکار در مشهد",
  description:
    "گروه توسعه آریانیل (آریانیل)؛ پیشرو در طراحی معماری ساختمان، مهندسی مکانیک و تاسیسات، طراحی و توسعه وب‌سایت‌های مدرن و توسعه استراتژیک کسب‌وکار در مشهد.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="font-sans bg-[#0b0f19] text-slate-100 antialiased selection:bg-amber-500/30 selection:text-amber-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
