const TelegramBot = require('node-telegram-bot-api');

const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

console.log('Bot is running...');

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'Welcome! I am your Shophelper bot 🎉\nChoose an option below:', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '📋 See Packages', callback_data: 'price' }],
        [{ text: '❓ Help', callback_data: 'help' }],
        [{ text: '📞 Contact Us', callback_data: 'contact' }]
      ]
    }
  });
});

bot.on('callback_query', (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  if (data === 'price') {
    bot.sendMessage(chatId, 'Our packages:\n1. Basic Bot - ₹500\n2. Website - ₹1000\n3. Automation Script - ₹800');
  } else if (data === 'help') {
    bot.sendMessage(chatId, 'Tap a button above, or type:\n/start - Welcome menu\n/price - See packages');
  } else if (data === 'contact') {
    bot.sendMessage(chatId, 'Message us here anytime! We reply within a few hours.');
  }

  bot.answerCallbackQuery(query.id);
});

bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  if (text && !text.startsWith('/')) {
    bot.sendMessage(chatId, `You said: "${text}"\nA real person will reply soon! Or type /start to see options.`);
  }
});
