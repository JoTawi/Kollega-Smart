require('dotenv').config();
const { Telegraf } = require('telegraf');
const fs = require('fs');

const MEMORY_FILE = 'memory.json';

const bot = new Telegraf(process.env.TELEGRAM_TOKEN);

function loadMemory() {
  if (!fs.existsSync(MEMORY_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(MEMORY_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function saveMemory(data) {
  fs.writeFileSync(MEMORY_FILE, JSON.stringify(data, null, 2), 'utf8');
}

bot.on('message', (ctx) => {
  const memory = loadMemory();

  memory.push({
    date: new Date().toISOString(),
    from: ctx.message.from,
    chat_id: ctx.message.chat.id,
    text: ctx.message.text || null,
    message_id: ctx.message.message_id,
  });

  saveMemory(memory);

  ctx.reply('received and saved');
});

bot.launch();
console.log('Bot started');

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
