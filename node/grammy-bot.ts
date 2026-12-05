// grammY (Node 18+) — force subscribe + Reply Ads. npm i grammy
import { Bot, InlineKeyboard } from "grammy";

const bot = new Bot(process.env.BOT_TOKEN!);
const mgram = async (path: string, body: object) => {
  const r = await fetch("https://api.mgram.biz" + path, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.MGRAM_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return ((await r.json()).data ?? {}) as any;
};

bot.on("message:text", async (ctx) => {
  const u = ctx.from;
  const gate = await mgram("/tasks", { user_id: u.id, language_code: u.language_code, is_premium: !!u.is_premium });
  if (!gate.skip) {
    const kb = new InlineKeyboard();
    for (const t of gate.tasks ?? []) kb.url(t.button_text, t.link).row();
    await ctx.reply("Subscribe to continue:", { reply_markup: kb.text("✅ Check", "mgram_check") });
    return;
  }
  await ctx.reply("Here is your result ...");
  await mgram("/reply-ads/show", { user_id: u.id, message_id: ctx.message.message_id });
});

bot.callbackQuery("mgram_check", async (ctx) => {
  const r = await mgram("/tasks/check", { user_id: ctx.from.id });
  await ctx.answerCallbackQuery({ text: r.skip ? "Thanks, you are in!" : "Not all tasks are done yet", show_alert: !r.skip });
});

bot.start();
