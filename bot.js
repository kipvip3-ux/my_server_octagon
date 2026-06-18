// bot.js
const TelegramBot = require('node-telegram-bot-api');

// Вставьте сюда ваш токен, полученный от BotFather
const token = '8404453461:AAFPeHvRqZT25dVv8WTxUsMZ9qsJvospRP8';

// Создаем экземпляр бота
const bot = new TelegramBot(token, { polling: true });

// ===== КОМАНДЫ =====

// 1. Команда /start (была в 4-м задании)
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Привет, октагон!');
});

// 2. Команда /help — возвращает список команд с описанием
bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id;
    const helpText = `
📋 *Список команд:*

/help — показать список команд
/site — ссылка на сайт Октагона
/creator — информация о создателе

*Как использовать:*
Просто отправьте команду в чат.
    `;
    bot.sendMessage(chatId, helpText, { parse_mode: 'Markdown' });
});

// 3. Команда /site — отправляет ссылку на сайт Октагона
bot.onText(/\/site/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, '🌐 Сайт Октагона: https://octagon.ru/');
});

// 4. Команда /creator — отправляет ваше ФИО
bot.onText(/\/creator/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, '👨‍💻 Создатель: Zheldak Kirill'); // Впишите своё ФИО
});

console.log('🤖 Бот запущен и готов к работе!');
console.log('📋 Доступные команды: /start, /help, /site, /creator');