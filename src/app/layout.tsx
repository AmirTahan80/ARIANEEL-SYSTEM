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
  metadataBase: new URL("https://arianeel.darkube.ir"),
  title: {
    default:
      "گروه توسعه آریانیل | طراحی معماری، مکانیک ساختمان، طراحی سایت و توسعه کسب‌وکار در مشهد",
    template: "%s | گروه توسعه آریانیل",
  },
  description:
    "گروه توسعه آریانیل (آریانیل) در مشهد؛ ارائه‌دهنده خدمات تخصصی طراحی معماری ساختمان و BIM، مهندسی مکانیک و تاسیسات HVAC، طراحی و توسعه وب‌سایت با Next.js و توسعه استراتژیک کسب‌وکار.",
  keywords: [
    "گروه توسعه آریانیل",
    "آریانیل",
    "معماری ساختمان مشهد",
    "طراحی معماری و BIM مشهد",
    "مهندسی مکانیک ساختمان مشهد",
    "تاسیسات تهویه مطبوع HVAC",
    "طراحی سایت در مشهد",
    "توسعه کسب‌وکار مشهد",
    "Arianeel Development Group",
    "Arianeel System",
  ],
  authors: [{ name: "گروه توسعه آریانیل" }],
  creator: "Arianeel Development Group",
  publisher: "گروه توسعه آریانیل",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "https://arianeel.darkube.ir",
    siteName: "گروه توسعه آریانیل",
    title: "گروه توسعه آریانیل | معماری، مکانیک، وب و توسعه کسب‌وکار در مشهد",
    description:
      "ارائه خدمات تخصصی مهندسی معماری، مکانیک ساختمان، طراحی وب‌سایت مدرن و توسعه کسب‌وکار در مشهد.",
    images: [
      {
        url: "/images/hero-architectural.jpg",
        width: 1200,
        height: 630,
        alt: "گروه توسعه آریانیل - معماری و تحول دیجیتال",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "گروه توسعه آریانیل | معماری و تحول دیجیتال در مشهد",
    description:
      "خدمات تخصصی طراحی معماری، تاسیسات مکانیکی، طراحی وب‌سایت و توسعه کسب‌وکار.",
    images: ["/images/hero-architectural.jpg"],
  },
  alternates: {
    canonical: "https://arianeel.darkube.ir",
  },
  verification: {
    google: "pn43Y3du47QUkfTFUINnw63W7l6eY8v1uh2DKWLuRGU",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://arianeel.darkube.ir/#organization",
      name: "گروه توسعه آریانیل",
      alternateName: ["آریانیل", "Arianeel Development Group", "ARIANEEL SYSTEM"],
      url: "https://arianeel.darkube.ir",
      logo: "https://arianeel.darkube.ir/images/arianeel-logo.png",
      image: "https://arianeel.darkube.ir/images/hero-architectural.jpg",
      description:
        "گروه توسعه آریانیل پیشرو در طراحی معماری ساختمان (BIM)، مهندسی مکانیک و تاسیسات (HVAC)، طراحی و توسعه وب‌سایت مدرن و مشاوره توسعه کسب‌وکار در مشهد.",
      telephone: "+989363796401",
      email: "eng.amirtahan@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "مشهد",
        addressRegion: "خراسان رضوی",
        addressCountry: "IR",
      },
      areaServed: ["مشهد", "ایران"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "خدمات گروه توسعه آریانیل",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "معماری ساختمان و مدل‌سازی اطلاعات ساختمان (BIM)",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "مکانیک ساختمان و سیستم‌های تهویه مطبوع (HVAC)",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "طراحی و توسعه وب‌سایت مدرن و فول‌استک",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "توسعه کسب‌وکار، مارکتینگ و مدیریت پروژه",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "گروه توسعه آریانیل چه خدماتی در مشهد ارائه می‌دهد؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "گروه توسعه آریانیل چهار خدمت تخصصی شامل طراحی معماری ساختمان و BIM، مهندسی مکانیک ساختمان و تهویه مطبوع (HVAC)، طراحی و توسعه وب‌سایت مدرن (Next.js) و توسعه کسب‌وکار و مدیریت پروژه را در مشهد و سراسر ایران ارائه می‌دهد.",
          },
        },
        {
          "@type": "Question",
          name: "راه‌های تماس با گروه توسعه آریانیل چیست؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "برای مشاوره و ثبت درخواست پروژه می‌توانید با شماره 09363796401 تماس بگیرید یا به ایمیل eng.amirtahan@gmail.com پیام ارسال کنید و یا از طریق فرم درخواست آزاد در وب‌سایت اقدام نمایید.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-[#0b0f17] text-slate-100 antialiased selection:bg-amber-500/30 selection:text-amber-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
