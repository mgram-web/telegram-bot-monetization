// Telegram Mini App: the page sends initData to YOUR backend; the backend calls MGRAM (never put the key in the page).
// Frontend
const res = await fetch("/api/mgram-tasks", { method: "POST", body: Telegram.WebApp.initData });
const { tasks, skip } = await res.json();   // render tasks[i].button_text → Telegram.WebApp.openTelegramLink(tasks[i].link)

// Backend (Node/Express): Telegram signs initData; MGRAM verifies it
app.post("/api/mgram-tasks", express.text(), async (req, res) => {
  const user = JSON.parse(new URLSearchParams(req.body).get("user") || "{}");
  const r = await fetch("https://api.mgram.biz/tasks", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.MGRAM_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: user.id, init_data: req.body }),
  });
  res.json((await r.json()).data ?? {});
});
