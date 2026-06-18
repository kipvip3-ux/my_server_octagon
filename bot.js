// bot.js
const TelegramBot = require('node-telegram-bot-api');
const db = require('./db.js'); // Подключаем базу данных

// Вставьте сюда ваш токен, полученный от BotFather
const token = '8404453461:AAFPeHvRqZT25dVv8WTxUsMZ9qsJvospRP8';

// Создаем экземпляр бота
const bot = new TelegramBot(token, { polling: true });

// ===== ВСПОМОГАТЕЛЬНАЯ ФУНКЦИЯ ДЛЯ ФОРМАТИРОВАНИЯ ЗАПИСИ =====
function formatItem(item) {
    return `(${item.id}) - ${item.name}: ${item.desc}`;
}

// ===== КОМАНДЫ =====

// 1. /start
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Привет, октагон!');
});

// 2. /help
bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id;
    const helpText = `
📋 *Список команд:*

/help — показать список команд
/site — ссылка на сайт Октагона
/creator — информация о создателе

/randomItem — получить случайный предмет из БД
/getItemByID ID — получить предмет по ID (например: /getItemByID 5)
/deleteItem ID — удалить предмет по ID (например: /deleteItem 5)

*Как использовать:*
Просто отправьте команду в чат.
    `;
    bot.sendMessage(chatId, helpText, { parse_mode: 'Markdown' });
});

// 3. /site
bot.onText(/\/site/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, '🌐 Сайт Октагона: https://octagon.ru/');
});

// 4. /creator
bot.onText(/\/creator/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, '👨‍💻 Создатель: Zheldak Kirill'); // Впишите своё ФИО
});

// ===== НОВЫЕ КОМАНДЫ ДЛЯ РАБОТЫ С БД =====

// 5. /randomItem — получить случайный предмет
bot.onText(/\/randomItem/, (msg) => {
    const chatId = msg.chat.id;
    const query = 'SELECT * FROM Items ORDER BY RAND() LIMIT 1';
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Ошибка БД:', err.message);
            return bot.sendMessage(chatId, '❌ Ошибка при получении данных');
        }
        
        if (results.length === 0) {
            return bot.sendMessage(chatId, '📭 В базе данных нет предметов');
        }
        
        const item = results[0];
        const message = formatItem(item);
        bot.sendMessage(chatId, `🎲 Случайный предмет:\n${message}`);
    });
});

// 6. /getItemByID ID — получить предмет по ID
bot.onText(/\/getItemByID (\d+)/, (msg, match) => {
    const chatId = msg.chat.id;
    const id = match[1]; // Получаем ID из команды
    
    const query = 'SELECT * FROM Items WHERE id = ?';
    db.query(query, [id], (err, results) => {
        if (err) {
            console.error('Ошибка БД:', err.message);
            return bot.sendMessage(chatId, '❌ Ошибка при получении данных');
        }
        
        if (results.length === 0) {
            return bot.sendMessage(chatId, `❌ Предмет с ID ${id} не найден`);
        }
        
        const item = results[0];
        const message = formatItem(item);
        bot.sendMessage(chatId, `🔍 Найден предмет:\n${message}`);
    });
});

// 7. /deleteItem ID — удалить предмет по ID
bot.onText(/\/deleteItem (\d+)/, (msg, match) => {
    const chatId = msg.chat.id;
    const id = match[1]; // Получаем ID из команды
    
    // Сначала проверяем, существует ли запись
    const findQuery = 'SELECT * FROM Items WHERE id = ?';
    db.query(findQuery, [id], (err, results) => {
        if (err) {
            console.error('Ошибка БД:', err.message);
            return bot.sendMessage(chatId, '❌ Ошибка при проверке данных');
        }
        
        if (results.length === 0) {
            return bot.sendMessage(chatId, `❌ Ошибка: предмет с ID ${id} не найден`);
        }
        
        // Если запись существует — удаляем
        const deleteQuery = 'DELETE FROM Items WHERE id = ?';
        db.query(deleteQuery, [id], (err) => {
            if (err) {
                console.error('Ошибка при удалении:', err.message);
                return bot.sendMessage(chatId, '❌ Ошибка при удалении');
            }
            
            bot.sendMessage(chatId, `✅ Удачно: предмет с ID ${id} удалён`);
        });
    });
});

console.log('🤖 Бот запущен и готов к работе!');
console.log('📋 Доступные команды: /start, /help, /site, /creator, /randomItem, /getItemByID, /deleteItem');