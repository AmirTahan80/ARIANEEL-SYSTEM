import { NextResponse } from "next/server";
import fs from "fs/promises";
import os from "os";
import path from "path";

export interface StoredRequest {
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

const DB_PATH = path.join(os.tmpdir(), "arianeel-requests.json");
const TELEGRAM_BOT_TOKEN =
  process.env.TELEGRAM_BOT_TOKEN ||
  "9003791065:AAEdeM3lXcJr8RAwWWGAJ7-glKdNy5T0-p0";

declare global {
  var __arianeelRequests: StoredRequest[] | undefined;
  var __arianeelTelegramChatIds: string[] | undefined;
}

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

async function readRequests(): Promise<StoredRequest[]> {
  if (globalThis.__arianeelRequests) {
    return globalThis.__arianeelRequests;
  }
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      globalThis.__arianeelRequests = parsed;
      return parsed;
    }
  } catch {
    // ignore if file does not exist yet
  }
  globalThis.__arianeelRequests = [];
  return [];
}

async function writeRequests(items: StoredRequest[]): Promise<void> {
  globalThis.__arianeelRequests = items;
  try {
    await fs.writeFile(DB_PATH, JSON.stringify(items, null, 2), "utf-8");
  } catch {
    // keep in-memory store even if disk write is unavailable
  }
}

async function resolveTelegramChatIds(): Promise<string[]> {
  if (process.env.TELEGRAM_CHAT_ID) {
    return process.env.TELEGRAM_CHAT_ID.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (
    globalThis.__arianeelTelegramChatIds &&
    globalThis.__arianeelTelegramChatIds.length > 0
  ) {
    return globalThis.__arianeelTelegramChatIds;
  }
  try {
    const res = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates`,
      { signal: AbortSignal.timeout(5000) }
    );
    const data = await res.json();
    if (data?.ok && Array.isArray(data.result)) {
      const ids = Array.from(
        new Set<string>(
          data.result
            .map(
              (u: { message?: { chat?: { id?: number | string } } }) =>
                u?.message?.chat?.id
            )
            .filter(Boolean)
            .map((id: number | string) => String(id))
        )
      );
      if (ids.length > 0) {
        globalThis.__arianeelTelegramChatIds = ids;
        return ids;
      }
    }
  } catch {
    // Telegram API unreachable from local network
  }
  return [];
}

async function sendTelegramNotification(
  record: StoredRequest,
  file: File | null
): Promise<void> {
  try {
    const chatIds = await resolveTelegramChatIds();
    if (chatIds.length === 0) return;

    const lines = [
      "📩 *درخواست جدید در وب‌سایت آریانیل*",
      "",
      `📂 *دسته‌بندی:* ${record.category}`,
      `👤 *نام:* ${record.name}`,
      `📞 *تلفن:* ${record.phone}`,
      record.email ? `📧 *ایمیل:* ${record.email}` : null,
      `🏷 *نوع:* ${
        record.clientType === "company" ? "شرکت / سازمان" : "پروژه شخصی"
      }`,
      record.clientType === "company"
        ? `🏢 *شرکت:* ${record.companyName} (شماره ثبت: ${record.registrationNumber})`
        : null,
      `📝 *توضیحات:* ${record.description}`,
      `👨‍💼 *مسئول مربوطه:* ${record.routedTo.staffName}`,
    ]
      .filter(Boolean)
      .join("\n");

    for (const chatId of chatIds) {
      await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: lines,
            parse_mode: "Markdown",
          }),
          signal: AbortSignal.timeout(5000),
        }
      );

      if (file && file.size > 0) {
        const docForm = new FormData();
        docForm.append("chat_id", chatId);
        docForm.append("document", file, file.name);
        docForm.append("caption", `📎 فایل پیوست درخواست ${record.name}`);
        await fetch(
          `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendDocument`,
          {
            method: "POST",
            body: docForm,
            signal: AbortSignal.timeout(8000),
          }
        );
      }
    }
  } catch {
    // Never fail request submission if Telegram notification fails
  }
}

export async function GET() {
  const items = await readRequests();
  return NextResponse.json({ ok: true, requests: items });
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

    // Forward notification & attachment to Telegram bot
    await sendTelegramNotification(newRecord, file);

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
