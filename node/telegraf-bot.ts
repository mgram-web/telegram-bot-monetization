// Telegraf — the gate in a middleware. npm i telegraf
import { Telegraf, Markup } from "telegraf";

const bot = new Telegraf(process.env.BOT_TOKEN!);
const mgram = (path: string, body: object) =>
  fetch("https://api.mgram.biz" + path, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.MGRAM_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then((r) => r.json()).then((j: any) => j.data ?? {});

bot.use(async (ctx, next) => {
  if (!ctx.from || !ctx.message) return next();
  const gate = await mgram("/tasks", { user_id: ctx.from.id, language_code: ctx.from.language_code });
  if (gate.skip) return next();
  const buttons = (gate.tasks ?? []).map((t: any) => [Markup.button.url(t.button_text, t.link)]);
  buttons.push([Markup.button.callback("✅ Check", "mgram_check")]);
  return ctx.reply("Subscribe to continue:", Markup.inlineKeyboard(buttons));
});
