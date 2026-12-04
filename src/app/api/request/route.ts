import { NextResponse } from "next/server";

const CATEGORY_ROUTING: Record<
  string,
  { staffName: string; staffEmail: string }
> = {
  "معماری ساختمان": {
    staffName: "افسانه طهان (مهندس معمار)",
    staffEmail: "eng.amirtahan@gmail.com",
  },
  "مکانیک ساختمان": {
    staffName: "محمد طهان (مدیریت فنی و مکانیک)",
    staffEmail: "eng.amirtahan@gmail.com",
  },
  "طراحی و توسعه وب‌سایت": {
    staffName: "امیر طهان (توسعه‌دهنده ارشد)",
    staffEmail: "eng.amirtahan@gmail.com",
  },
  "توسعه کسب‌وکار": {
    staffName: "بهنوش اکبری (مارکتینگ و PM)",
    staffEmail: "eng.bhakbari@gmail.com",
  },
  "انتقادات و پیشنهادات": {
    staffName: "مدیریت گروه توسعه آریانیل",
    staffEmail: "eng.amirtahan@gmail.com",
  },
};

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const category = String(formData.get("category") || "توسعه کسب‌وکار").trim();
    const clientType = String(formData.get("clientType") || "personal").trim();
    const companyName = String(formData.get("companyName") || "").trim();
    const registrationNumber = String(
      formData.get("registrationNumber") || ""
    ).trim();
    const description = String(formData.get("description") || "").trim();
    const file = formData.get("file") as File | null;

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "لطفاً نام و شماره تماس را وارد کنید." },
        { status: 400 }
      );
    }

    if (clientType === "company" && (!companyName || !registrationNumber)) {
      return NextResponse.json(
        {
          ok: false,
          error: "برای درخواست‌های سازمانی، نام شرکت و شماره ثبت الزامی است.",
        },
        { status: 400 }
      );
    }

    const target =
      CATEGORY_ROUTING[category] || CATEGORY_ROUTING["انتقادات و پیشنهادات"];

    const fileInfo =
      file && file.size > 0
        ? { name: file.name, size: file.size, type: file.type }
        : null;

    // Log structured request dispatch on server
    console.log("[ARIANEEL REQUEST DISPATCH]", {
      routedTo: target,
      category,
      clientType,
      name,
      phone,
      email: email || null,
      companyName: clientType === "company" ? companyName : null,
      registrationNumber: clientType === "company" ? registrationNumber : null,
      description,
      attachment: fileInfo,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      routedTo: target,
      category,
      attachmentName: fileInfo?.name || null,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "خطا در پردازش درخواست. لطفاً مجدداً تلاش کنید." },
      { status: 500 }
    );
  }
}
