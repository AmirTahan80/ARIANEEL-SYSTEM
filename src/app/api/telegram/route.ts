import { NextResponse } from "next/server";
import {
  CATEGORY_ROUTING,
  StoredRequest,
  TELEGRAM_API_BASE,
  TELEGRAM_BOT_TOKEN,
  readRequests,
  registerAdminChatId,
  sendTelegramNotification,
  writeRequests,
} from "@/lib/requestsStore";

interface BotSession {
  step: "idle" | "awaiting_name" | "awaiting_phone";
  category?: string;
  name?: string;
}

declare global {
  var __arianeelBotSessions: Record<string, BotSession> | undefined;
}

function getSessions(): Record<string, BotSession> {
  if (!globalThis.__arianeelBotSessions) {
    globalThis.__arianeelBotSessions = {};
  }
  return globalThis.__arianeelBotSessions;
}

const MAIN_KEYBOARD = {
  keyboard: [
    [{ text: "📝 ثبت درخواست پروژه" }],
    [{ text: "👥 ارتباط با تیم آریانیل" }, { text: "ℹ️ درباره آریانیل" }],
  ],
  resize_keyboard: true,
};

const TEAM_PROFILES: Record<string, string> = {
  ceo: [
    "👤 *محمد طهان — مدیر عامل*",
    "گروه توسعه آریانیل",
    "",
    "📞 تلفن: `09355698649`",
    "✈️ تلگرام: @UGwjkopmn",
  ].join("\n"),
  developer: [
    "💻 *امیر طهان — توسعه‌دهنده ارشد فول‌استک*",
    "طراحی و توسعه وب‌سایت و سیستم‌های ابری",
    "",
    "🌐 وب‌سایت: https://amirtahan.ir/",
    "🐙 گیت‌هاب: https://github.com/AmirTahan80",
    "📧 ایمیل: eng.amirtahan@gmail.com",
    "📞 تلفن: `09363796401`",
    "✈️ تلگرام: @AmirTahan1",
  ].join("\n"),
  marketing: [
    "📊 *بهنوش اکبری — مارکتینگ و PM (Project Manager)*",
    "مدیریت پروژه، برندینگ و توسعه کسب‌وکار",
    "",
    "📧 ایمیل: eng.bhakbari@gmail.com",
    "🔗 لینکدین: https://www.linkedin.com/in/eng-bhnush-akbari/",
    "🐙 گیت‌هاب: https://github.com/Behnush-Akbari",
  ].join("\n"),
  architect: [
    "🏛 *افسانه طهان — مهندس معمار*",
    "طراحی معماری معاصر و BIM",
    "",
    "📍 دفتر مشهد، ایران",
    "📞 جهت هماهنگی با دفتر: `09363796401`",
  ].join("\n"),
};

async function tgCall(method: string, payload: Record<string, unknown>) {
  const res = await fetch(
    `${TELEGRAM_API_BASE}/bot${TELEGRAM_BOT_TOKEN}/${method}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(7000),
    }
  );
  return res.json();
}

async function sendMainMenu(chatId: number | string, text?: string) {
  await tgCall("sendMessage", {
    chat_id: chatId,
    text:
      text ||
      "سلام! به ربات رسمی *گروه توسعه آریانیل* خوش آمدید 👋\nلطفاً یکی از گزینه‌های زیر را انتخاب کنید:",
    parse_mode: "Markdown",
    reply_markup: MAIN_KEYBOARD,
  });
}

async function sendServicesMenu(chatId: number | string) {
  await tgCall("sendMessage", {
    chat_id: chatId,
    text: "📂 لطفاً خدمت یا دسته‌بندی مورد نظر خود را انتخاب کنید:",
    reply_markup: {
      inline_keyboard: [
        [{ text: "🏛 معماری ساختمان", callback_data: "srv:معماری ساختمان" }],
        [{ text: "⚙️ مکانیک ساختمان", callback_data: "srv:مکانیک ساختمان" }],
        [
          {
            text: "💻 طراحی و توسعه وب‌سایت",
            callback_data: "srv:طراحی و توسعه وب‌سایت",
          },
        ],
        [{ text: "📈 توسعه کسب‌وکار", callback_data: "srv:توسعه کسب‌وکار" }],
        [
          {
            text: "💡 انتقادات و پیشنهادات",
            callback_data: "srv:انتقادات و پیشنهادات",
          },
        ],
      ],
    },
  });
}

async function sendTeamMenu(chatId: number | string) {
  await tgCall("sendMessage", {
    chat_id: chatId,
    text: "👥 برای دریافت مشخصات و راه‌های ارتباطی، یکی از اعضای تیم آریانیل را انتخاب کنید:",
    reply_markup: {
      inline_keyboard: [
        [{ text: "👔 مدیر عامل — محمد طهان", callback_data: "team:ceo" }],
        [
          {
            text: "💻 توسعه‌دهنده — امیر طهان",
            callback_data: "team:developer",
          },
        ],
        [
          {
            text: "📊 مارکتینگ و PM — بهنوش اکبری",
            callback_data: "team:marketing",
          },
        ],
        [
          {
            text: "🏛 مهندس معمار — افسانه طهان",
            callback_data: "team:architect",
          },
        ],
      ],
    },
  });
}

async function sendAbout(chatId: number | string) {
  await tgCall("sendMessage", {
    chat_id: chatId,
    text: [
      "🏛 *درباره گروه توسعه آریانیل*",
      "",
      "گروه توسعه آریانیل در مشهد، پیشرو در تلفیق مهندسی ساختمان و تحول دیجیتال است:",
      "• طراحی معماری مدرن و BIM",
      "• مهندسی مکانیک و تاسیسات هوشمند (HVAC)",
      "• طراحی و توسعه وب‌سایت‌های مدرن (Next.js)",
      "• توسعه کسب‌وکار و مدیریت پروژه",
      "",
      "🌐 وب‌سایت: https://arianeel.darkube.ir",
      "📞 تلفن تماس: `09363796401`",
      "📧 ایمیل: eng.amirtahan@gmail.com",
    ].join("\n"),
    parse_mode: "Markdown",
  });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  if (searchParams.get("action") === "setup") {
    const webhookUrl = "https://arianeel.darkube.ir/api/telegram";
    try {
      const webhookRes = await tgCall("setWebhook", { url: webhookUrl });
      const commandsRes = await tgCall("setMyCommands", {
        commands: [
          { command: "start", description: "شروع و نمایش منوی اصلی" },
          { command: "request", description: "ثبت درخواست پروژه" },
          { command: "team", description: "ارتباط با تیم آریانیل" },
          { command: "about", description: "درباره گروه توسعه آریانیل" },
        ],
      });
      return NextResponse.json({
        ok: true,
        apiBase: TELEGRAM_API_BASE,
        webhookUrl,
        webhookRes,
        commandsRes,
      });
    } catch (err) {
      return NextResponse.json(
        {
          ok: false,
          apiBase: TELEGRAM_API_BASE,
          error:
            "اتصال به سرور تلگرام برقرار نشد (احتمالاً به دلیل محدودیت دسترسی شبکه سرور به api.telegram.org). متغیر TELEGRAM_API_BASE را روی یک Cloudflare Worker تنظیم کنید.",
          details: err instanceof Error ? err.message : String(err),
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    apiBase: TELEGRAM_API_BASE,
    status: "Arianeel Telegram Bot Webhook is active",
  });
}

export async function POST(req: Request) {
  try {
    const update = await req.json();
    const sessions = getSessions();

    // Handle inline button callbacks
    if (update.callback_query) {
      const cb = update.callback_query;
      const chatId = cb.message?.chat?.id;
      const data = String(cb.data || "");

      await tgCall("answerCallbackQuery", { callback_query_id: cb.id });

      if (!chatId) return NextResponse.json({ ok: true });

      if (data.startsWith("team:")) {
        const key = data.replace("team:", "");
        const profileText = TEAM_PROFILES[key];
        if (profileText) {
          await tgCall("sendMessage", {
            chat_id: chatId,
            text: profileText,
            parse_mode: "Markdown",
          });
        }
      } else if (data.startsWith("srv:")) {
        const category = data.replace("srv:", "");
        sessions[String(chatId)] = {
          step: "awaiting_name",
          category,
        };
        await tgCall("sendMessage", {
          chat_id: chatId,
          text: `✅ خدمت انتخاب‌شده: *${category}*\n\nلطفاً *نام و نام خانوادگی* خود را وارد کنید:`,
          parse_mode: "Markdown",
        });
      }

      return NextResponse.json({ ok: true });
    }

    // Handle text messages
    const msg = update.message;
    if (!msg?.chat?.id || !msg.text) {
      return NextResponse.json({ ok: true });
    }

    const chatId = msg.chat.id;
    const text = String(msg.text).trim();
    const key = String(chatId);

    // Record chat ID so /start registers admin/user updates cleanly
    registerAdminChatId(chatId);

    // Handle commands & main menu buttons (resetting any in-progress form)
    if (text === "/start" || text === "/menu") {
      sessions[key] = { step: "idle" };
      await sendMainMenu(chatId);
      return NextResponse.json({ ok: true });
    }

    if (text === "/request" || text === "📝 ثبت درخواست پروژه") {
      sessions[key] = { step: "idle" };
      await sendServicesMenu(chatId);
      return NextResponse.json({ ok: true });
    }

    if (text === "/team" || text === "👥 ارتباط با تیم آریانیل") {
      sessions[key] = { step: "idle" };
      await sendTeamMenu(chatId);
      return NextResponse.json({ ok: true });
    }

    if (text === "/about" || text === "ℹ️ درباره آریانیل") {
      sessions[key] = { step: "idle" };
      await sendAbout(chatId);
      return NextResponse.json({ ok: true });
    }

    // Handle multi-step project request flow
    const session = sessions[key];
    if (session?.step === "awaiting_name") {
      session.name = text;
      session.step = "awaiting_phone";
      await tgCall("sendMessage", {
        chat_id: chatId,
        text: "📞 لطفاً *شماره تماس* خود را وارد کنید تا کارشناسان ما با شما ارتباط بگیرند:",
        parse_mode: "Markdown",
      });
      return NextResponse.json({ ok: true });
    }

    if (session?.step === "awaiting_phone") {
      const category = session.category || "توسعه کسب‌وکار";
      const name = session.name || "کاربر تلگرام";
      const phone = text;
      const target =
        CATEGORY_ROUTING[category] || CATEGORY_ROUTING["انتقادات و پیشنهادات"];

      const newRecord: StoredRequest = {
        id: `tg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        phone,
        email: null,
        category,
        clientType: "personal",
        companyName: null,
        registrationNumber: null,
        description: "ثبت‌شده از طریق ربات تلگرام آریانیل",
        attachmentName: null,
        routedTo: target,
        createdAt: new Date().toISOString(),
      };

      const existing = await readRequests();
      await writeRequests([newRecord, ...existing]);
      await sendTelegramNotification(newRecord, null);

      sessions[key] = { step: "idle" };

      await tgCall("sendMessage", {
        chat_id: chatId,
        text: [
          "✅ *درخواست شما با موفقیت ثبت شد!*",
          "",
          `📂 خدمت: *${category}*`,
          `👤 نام: *${name}*`,
          `📞 تلفن: \`${phone}\``,
          "",
          `کارشناس مربوطه (${target.staffName}) در اسرع وقت با شما تماس خواهد گرفت.`,
        ].join("\n"),
        parse_mode: "Markdown",
        reply_markup: MAIN_KEYBOARD,
      });
      return NextResponse.json({ ok: true });
    }

    // Fallback: show main menu
    await sendMainMenu(chatId);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
