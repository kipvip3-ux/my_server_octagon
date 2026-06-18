// db.js
const mysql = require('mysql2');

// Создаем подключение к базе данных
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Если вы не устанавливали пароль для XAMPP, оставьте пустым
    database: 'ChatBotTests',
    port: 3306 // Стандартный порт MySQL
});

// Проверяем подключение
connection.connect((err) => {
    if (err) {
        console.error('Ошибка подключения к БД:', err.message);
        return;
    }
    console.log('✅ Успешное подключение к БД ChatBotTests');
});

// Экспортируем объект connection, чтобы использовать в других файлах
module.exports = connection;