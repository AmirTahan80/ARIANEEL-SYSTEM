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

declare global {
  var __arianeelRequests: StoredRequest[] | undefined;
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
