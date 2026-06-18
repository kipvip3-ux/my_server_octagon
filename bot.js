const TelegramBot = require('node-telegram-bot-api');

const token = '8404453461:AAFPeHvRqZT25dVv8WTxUsMZ9qsJvospRP8'; // Вставьте свой токен

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Привет, октагон!');
});

console.log('🤖 Бот запущен и готов к работе!');