"""Telegram bot monetization — bot.py (aiogram 3 + MGRAM). Run: BOT_TOKEN=... MGRAM_API_KEY=... python bot.py"""
import asyncio
import os

from aiogram import Bot, Dispatcher, F
from aiogram.filters import CommandStart
from aiogram.types import Message

from mgram_gate import MgramClient, MgramGate

bot = Bot(os.environ["BOT_TOKEN"])
dp = Dispatcher()
mgram = MgramClient(os.environ["MGRAM_API_KEY"])  # key: @mgram → bot stats → Settings → API access
gate = MgramGate(mgram)
gate.setup(dp)  # sponsor tasks before the answer


@dp.message(CommandStart())
async def start(message: Message) -> None:
    await message.answer("Hi! Send me a link and I'll do the job.")


@dp.message(F.text)
async def handle(message: Message) -> None:
    await message.answer(f"Done: {message.text}")
    await gate.show_ad(message)  # an ad after the useful answer


async def main() -> None:
    try:
        await dp.start_polling(bot)
    finally:
        await mgram.close()


if __name__ == "__main__":
    asyncio.run(main())
