export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  accent: "bronze" | "cyan";
  iconName: "Compass" | "Fan" | "Code2" | "TrendingUp";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  avatar: string;
  accent: "bronze" | "cyan";
  contacts: {
    website?: string;
    github?: string;
    email?: string;
    phone?: string;
    telegram?: string;
    linkedin?: string;
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "bim-modern-architecture",
    title: "نقش مدل‌سازی اطلاعات ساختمان (BIM) در معماری پایدار و هوشمند",
    excerpt:
      "چگونه همگام‌سازی داده‌های سه‌بعدی و دوقلوی دیجیتال، خطاهای اجرایی را به صفر رسانده و بهره‌وری انرژی را در پروژه‌های لوکس مشهد متحول می‌کند.",
    content:
      "فناوری مدل‌سازی اطلاعات ساختمان (BIM) فراتر از یک ترسیم سه‌بعدی ساده است؛ این رویکرد یکپارچه تمامی داده‌های معماری، سازه و تاسیسات را در یک مدل هوشمند گرد هم می‌آورد. در گروه توسعه آریانیل، استفاده از BIM پیش از شروع عملیات اجرایی باعث کشف تداخل‌های احتمالی، برآورد دقیق هزینه‌ها و بهینه‌سازی مصرف انرژی در ساختمان‌های مدرن مشهد می‌شود.",
    category: "معماری و BIM",
    readTime: "۵ دقیقه مطالعه",
    date: "۱۴ آذر ۱۴۰۵",
    image: "/images/blog-architecture-bim.jpg",
  },
  {
    id: "smart-hvac-systems",
    title: "بهینه‌سازی سیستم‌های مکانیک ساختمان و تهویه مطبوع هوشمند",
    excerpt:
      "بررسی استانداردهای نوین طراحی تاسیسات مکانیکی، کاهش مصرف انرژی تا ۴۰ درصد و یکپارچه‌سازی موتورخانه‌های هوشمند در برج‌های مسکونی و تجاری.",
    content:
      "طراحی اصولی سیستم‌های مکانیک و تهویه مطبوع (HVAC) نقشی حیاتی در آسایش ساکنین و کاهش هزینه‌های بهره‌برداری دارد. با بهره‌گیری از سیستم‌های VRF، بازیاب‌های حرارتی و کنترلرهای هوشمند BMS، می‌توان راندمان انرژی ساختمان را به‌صورت چشمگیری افزایش داد و استهلاک تجهیزات موتورخانه را به حداقل رساند.",
    category: "مکانیک ساختمان",
    readTime: "۴ دقیقه مطالعه",
    date: "۱۲ آذر ۱۴۰۵",
    image: "/images/blog-mechanical-hvac.svg",
  },
  {
    id: "digital-transformation-web",
    title: "توسعه کسب‌وکار در عصر دیجیتال: از وب‌سایت مدرن تا رشد مقیاس‌پذیر",
    excerpt:
      "چرا معماری نرم‌افزار تمیز، تجربه کاربری (UX) دقیق و استراتژی‌های داده‌محور، مزیت رقابتی اصلی برندهای پیشرو در بازار امروز است.",
    content:
      "امروزه وب‌سایت تنها یک کاتالوگ آنلاین نیست، بلکه قلب تپنده جذب مشتری و اعتبار دیجیتال یک برند است. ترکیب سرعت بالا با معماری Next.js، طراحی رابط کاربری چشم‌نواز و استراتژی‌های بازاریابی هدفمند، کسب‌وکارهای سنتی و مدرن را به رهبران بازار خود تبدیل می‌کند.",
    category: "وب و توسعه کسب‌وکار",
    readTime: "۶ دقیقه مطالعه",
    date: "۱۰ آذر ۱۴۰۵",
    image: "/images/blog-web-business.svg",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "architecture",
    title: "معماری ساختمان",
    subtitle: "Architectural Design & Engineering",
    description:
      "طراحی معماری مدرن، لوکس و پایدار با بهره‌گیری از فناوری BIM، مدلسازی سه‌بعدی دقیق و نظارت عالیه بر اجرا در پروژه‌های مسکونی، تجاری و اداری.",
    features: [
      "طراحی فاز یک و دو معماری مطابق با ضوابط نظام مهندسی",
      "مدلسازی اطلاعات ساختمان (BIM) و رندرینگ واقع‌گرایانه",
      "طراحی داخلی مینیمال، لوکس و بهینه‌سازی فضا",
      "مقاوم‌سازی و بازآفرینی فضاهای شهری",
    ],
    accent: "bronze",
    iconName: "Compass",
  },
  {
    id: "mechanical",
    title: "مکانیک ساختمان",
    subtitle: "Building Mechanical Systems & HVAC",
    description:
      "طراحی، محاسبات و نظارت بر سیستم‌های تاسیسات مکانیکی، تهویه مطبوع (HVAC)، آبرسانی، اطفای حریق و هوشمندسازی موتورخانه‌ها با بالاترین راندمان.",
    features: [
      "محاسبات بار حرارتی و برودتی با نرم‌افزارهای تخصصی",
      "طراحی سیستم‌های VRF، چیلر و هواسازهای هوشمند",
      "طراحی شبکه‌های آبرسانی، فاضلاب و اعلام و اطفای حریق",
      "بهینه‌سازی مصرف انرژی و ممیزی تاسیسات",
    ],
    accent: "cyan",
    iconName: "Fan",
  },
  {
    id: "web-dev",
    title: "طراحی و توسعه وب‌سایت",
    subtitle: "Web Design & Modern Development",
    description:
      "خلق پلتفرم‌های وب سریع، امن و مقیاس‌پذیر با معماری مدرن (Next.js / React)، رابط کاربری چشم‌نواز و سئوی تکنیکال برای برندهای متمایز.",
    features: [
      "طراحی اختصاصی UI/UX منطبق بر هویت بصری برند",
      "توسعه فول‌استک با Next.js، TypeScript و Tailwind CSS",
      "پورتال‌های سازمانی، فروشگاهی و داشبوردهای مدیریتی",
      "بهینه‌سازی سرعت (Core Web Vitals) و سئوی فنی",
    ],
    accent: "cyan",
    iconName: "Code2",
  },
  {
    id: "business-dev",
    title: "توسعه کسب‌وکار",
    subtitle: "Business Development & Strategic Growth",
    description:
      "مشاوره استراتژیک، بازطراحی مدل کسب‌وکار، دیجیتال‌سازی فرآیندهای سازمانی و تدوین نقشه راه رشد برای شرکت‌ها و استارتاپ‌ها.",
    features: [
      "تدوین استراتژی رشد، بازاریابی B2B و ورود به بازار",
      "تحلیل رقبا، امکان‌سنجی پروژه‌ها و مدل‌سازی مالی",
      "تحول دیجیتال و یکپارچه‌سازی سیستم‌های مدیریت پروژه",
      "مشاوره برندینگ، جذب سرمایه و توسعه شبکه‌های فروش",
    ],
    accent: "bronze",
    iconName: "TrendingUp",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ceo",
    name: "محمد طهان",
    role: "پروفایل مدیر عامل",
    specialty: "مدیرعامل گروه توسعه آریانیل",
    bio: "هدایت استراتژیک پروژه‌های کلان مهندسی، مدیریت یکپارچه ساخت و توسعه زیرساخت‌های تحول دیجیتال.",
    avatar: "/images/team-ceo.svg",
    accent: "bronze",
    contacts: {
      phone: "09355698649",
      telegram: "https://t.me/UGwjkopmn",
    },
  },
  {
    id: "developer",
    name: "امیر طهان",
    role: "پروفایل توسعه دهنده",
    specialty: "توسعه‌دهنده ارشد فول‌استک (Next.js & Cloud)",
    bio: "معماری نرم‌افزارهای وب مقیاس‌پذیر، طراحی سیستم‌های ابری و پیاده‌سازی رابط‌های کاربری مدرن.",
    avatar: "/images/team-dev.svg",
    accent: "cyan",
    contacts: {
      website: "https://amirtahan.ir/",
      github: "https://github.com/AmirTahan80",
      email: "eng.amirtahan@gmail.com",
      phone: "09363796401",
      telegram: "https://t.me/AmirTahan1",
    },
  },
  {
    id: "marketing",
    name: "بهنوش اکبری",
    role: "پروفایل مارکتینگ و PM",
    specialty: "مدیر مارکتینگ و مدیریت پروژه (Project Manager)",
    bio: "برنامه‌ریزی و کنترل پروژه، طراحی کمپین‌های رشد، برندینگ دیجیتال و توسعه استراتژیک کسب‌وکار.",
    avatar: "/images/team-marketing.svg",
    accent: "bronze",
    contacts: {
      phone: "0910******",
      email: "eng.bhakbari@gmail.com",
      linkedin: "https://www.linkedin.com/in/eng-bhnush-akbari/",
      github: "https://github.com/Behnush-Akbari",
    },
  },
  {
    id: "architect",
    name: "افسانه طهان",
    role: "پروفایل مهندس معمار",
    specialty: "مهندس معمار و طراح ارشد",
    bio: "طراحی معماری معاصر، مدل‌سازی اطلاعات ساختمان (BIM) و نظارت تخصصی بر پروژه‌های ساختمانی.",
    avatar: "/images/team-architect.svg",
    accent: "cyan",
    contacts: {
      phone: "0915******",
      telegram: "*********",
    },
  },
];
