<p align="center">
  <a href="https://mgram.biz/en?utm_source=github&utm_medium=telegram-bot-monetization&utm_campaign=en&utm_content=banner"><img src="assets/banner.png" alt="Telegram bot monetization" width="100%"></a>
</p>

<p align="center">
  <a href="https://github.com/mgram-web/telegram-bot-monetization/actions/workflows/ci.yml"><img alt="tests" src="https://github.com/mgram-web/telegram-bot-monetization/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="Python 3.10+" src="https://img.shields.io/badge/python-3.10%2B-f2c94c?labelColor=111111">
  <img alt="aiogram 3" src="https://img.shields.io/badge/aiogram-3.x-f2c94c?labelColor=111111">
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-f2c94c?labelColor=111111"></a>
  <a href="https://t.me/mgram?start=gh_x_en_badge"><img alt="@mgram" src="https://img.shields.io/badge/Telegram-@mgram-f2c94c?labelColor=111111&logo=telegram&logoColor=white"></a>
</p>

# Telegram bot monetization

**A ready-made template that makes your Telegram bot earn money — in one Python file.**

This repository plugs a Telegram bot into the [MGRAM](https://mgram.biz/en?utm_source=github&utm_medium=telegram-bot-monetization&utm_campaign=en&utm_content=lead) ad network. Before answering, the bot shows **sponsor tasks** (join a channel, start a bot) — that's a force-subscribe gate; after a useful answer it shows a short **Reply Ad**. You get **70% of every placement**, from the very first user, with payouts in USDT. If MGRAM is unreachable or has no tasks, users simply go through — your bot never breaks.

## What's inside

| | |
|---|---|
| [`mgram_gate.py`](mgram_gate.py) | The whole integration: API client, aiogram 3 gate, “Check” button, Reply Ads |
| [`bot.py`](bot.py) | A working bot: gate in one line, an ad after the answer |
| [`tests/`](tests/) | Tests of the client and the gate — run on every push |
| [`node/`](node/) | The same for grammY and Telegraf (TypeScript, plain fetch) |
| [`miniapp/`](miniapp/) | Telegram Mini App: initData from the page → your backend → MGRAM |
| [`.env.example`](.env.example) | The two keys you need |

## How it works

| Step | The user sees | API call |
|:---:|---|---|
| 1 | Writes to your bot | — |
| 2 | Sponsor buttons and “✅ Check” | `POST /tasks` |
| 3 | Taps “Check” — access opens | `POST /tasks/check` |
| 4 | Your bot's answer | — |
| 5 | A short ad from your bot | `POST /reply-ads/show` |

## Quick start

1. Connect your bot in [@mgram](https://t.me/mgram?start=add_token-gh_x_en) — send its token from @BotFather (the message is deleted at once).
2. In @mgram: **bot stats → Settings → API access** — copy the key.
3. Run it:

```bash
git clone https://github.com/mgram-web/telegram-bot-monetization
cd telegram-bot-monetization
pip install -r requirements.txt
BOT_TOKEN=123:ABC MGRAM_API_KEY=your_key python bot.py
```

```python
from mgram_gate import MgramClient, MgramGate

gate = MgramGate(MgramClient(MGRAM_API_KEY))
gate.setup(dp)               # sponsor tasks before the answer
...
await gate.show_ad(message)  # an ad after the useful answer
```

## What you earn

| Format | From bot size | Paid to you |
|---|---|---|
| Sponsor tasks | the first user | per subscription or bot start Telegram confirms |
| Reply Ads | 50 users | per 1,000 delivered impressions |
| Broadcasts (turned on in @mgram) | 50 users | per delivered message |

Current rates — [mgram.biz/en/monetize-telegram-bot](https://mgram.biz/en/monetize-telegram-bot?utm_source=github&utm_medium=telegram-bot-monetization&utm_campaign=en&utm_content=rates). Farms and repeats are never paid. Most campaigns today come from Russian-speaking advertisers.

## Settings

| Parameter | Default | Meaning |
|---|---|---|
| `skip_ttl` | 600 | seconds a user who passed is not checked again |
| `skip_commands` | `("/help",)` | commands that are never gated |
| `texts` | `TEXTS` | the window texts in your bot's language |

## FAQ

<details><summary><b>Will it break my bot?</b></summary>

No. Any error or timeout of the MGRAM API means “let the user through”.

</details>
<details><summary><b>Is my token safe?</b></summary>

The message with the token is deleted at once, and you can revoke the token in @BotFather any time. The API key stays on your server.

</details>
<details><summary><b>How do I get paid?</b></summary>

To CryptoBot or USDT on TON, no documents.

</details>
<details><summary><b>Do I need a big bot?</b></summary>

No: sponsor tasks work from the first user.

</details>

## Other languages

[Русский](https://github.com/mgram-web/monetizaciya-telegram-bota) &nbsp;·&nbsp; [Español](https://github.com/mgram-web/monetizar-bot-telegram) &nbsp;·&nbsp; [Português](https://github.com/mgram-web/ganhar-dinheiro-bot-telegram) &nbsp;·&nbsp; [Bahasa Indonesia](https://github.com/mgram-web/monetisasi-bot-telegram) &nbsp;·&nbsp; [Türkçe](https://github.com/mgram-web/telegram-bot-para-kazanma)

## Contacts

| | |
|---|---|
| Bot | [@mgram](https://t.me/mgram?start=gh_x_en_contacts) |
| Support | [support@mgram.biz](mailto:support@mgram.biz) |
| Website | [mgram.biz](https://mgram.biz/en?utm_source=github&utm_medium=telegram-bot-monetization&utm_campaign=en&utm_content=contacts) |
| API reference | [api.mgram.biz](https://api.mgram.biz/?utm_source=github&utm_medium=telegram-bot-monetization&utm_campaign=en&utm_content=contacts) · [OpenAPI](https://mgram.biz/openapi.json) |
| Python SDK | [mgram-sdk](https://github.com/mgram-web/mgram-sdk) |
| Telegram | [@mgram_channel](https://t.me/mgram_channel) · [@mgram_chat](https://t.me/mgram_chat) |

<sub>MIT © MGRAM</sub>
