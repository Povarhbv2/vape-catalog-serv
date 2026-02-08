require("dotenv").config();
const express = require("express");
const TelegramBot = require("node-telegram-bot-api");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const bot = new TelegramBot(process.env.BOT_TOKEN);
const ADMIN_ID = process.env.ADMIN_ID;

// Приём заказов
app.post("/order", (req,res)=>{

  const data = req.body;

  console.log("📦 Новый заказ:", data);

  // продавцу
  bot.sendMessage(
    ADMIN_ID,
    "🔥 Новый заказ:\n"+data.text
  );

  res.send({ok:true});
});

app.listen(3001,()=>{
  console.log("🚀 Сервер запущен на 3001");
});
