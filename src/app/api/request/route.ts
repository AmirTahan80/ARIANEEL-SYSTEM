import { NextResponse } from "next/server";
import {
  CATEGORY_ROUTING,
  StoredRequest,
  readRequests,
  sendEmailNotification,
  sendTelegramNotification,
  writeRequests,
} from "@/lib/requestsStore";

export async function GET() {
  const items = await readRequests();
  return NextResponse.json({
    ok: true,
    smtpConfigured: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS),
    telegramProxyConfigured: Boolean(process.env.TELEGRAM_API_BASE),
    requests: items,
  });
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const category = String(formData.get("category") || "توسعه کسب‌وکار").trim();
    const clientType =
      String(formData.get("clientType") || "personal").trim() === "company"
        ? "company"
        : "personal";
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

    const newRecord: StoredRequest = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      phone,
      email: email || null,
      category,
      clientType,
      companyName: clientType === "company" ? companyName : null,
      registrationNumber: clientType === "company" ? registrationNumber : null,
      description,
      attachmentName: fileInfo?.name || null,
      routedTo: target,
      createdAt: new Date().toISOString(),
    };

    const existing = await readRequests();
    await writeRequests([newRecord, ...existing]);

    const [emailSent] = await Promise.all([
      sendEmailNotification(newRecord, file),
      sendTelegramNotification(newRecord, file),
    ]);

    return NextResponse.json({
      ok: true,
      emailSent,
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
