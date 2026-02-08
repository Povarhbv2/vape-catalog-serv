require("dotenv").config();
const TelegramBot = require("node-telegram-bot-api");

const bot = new TelegramBot(process.env.BOT_TOKEN, {
  polling: true
});

const ADMIN_ID = process.env.ADMIN_ID;

console.log("✅ Бот запущен...");

// ===== /start =====
bot.onText(/\/start/, (msg) => {

  bot.sendMessage(msg.chat.id, "💨 VapeStock — Магазин", {
    reply_markup: {
      inline_keyboard: [[
        {
          text: "🛍 Открыть магазин",
          web_app: {
            // анти-кэш параметр
            url: "https://vape-catalog-n5ed.vercel.app/miniapp.html?v=" + Date.now()
          }
        }
      ]]
    }
  });

});

// ===== Ловим ВСЁ =====
bot.on("message", (msg) => {

  console.log("📩 UPDATE:", msg);

  if (!msg.web_app_data) return;

  console.log("🔥 WEB APP DATA:", msg.web_app_data.data);

  // Покупателю
  bot.sendMessage(
    msg.chat.id,
    "✅ Заказ получен! Скоро свяжемся."
  );

  // Продавцу
  if (ADMIN_ID) {
    bot.sendMessage(
      ADMIN_ID,
      "🔥 Новый заказ:\n" + msg.web_app_data.data
    );
  }

});

// ===== Ошибки =====
bot.on("polling_error", (err) => {
  console.log("⚠️ Polling error:", err.code);
});
