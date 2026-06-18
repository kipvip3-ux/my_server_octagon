// Подключаем модуль express
const express = require('express');

// Создаем экземпляр приложения
const app = express();

// Определяем порт, на котором будет работать сервер
const PORT = 3000;

// Обрабатываем GET-запрос на главную страницу ("/")
// При обращении к "http://localhost:3000/" сервер отправит HTML-ответ
app.get('/', (req, res) => {
    res.send('<h1>Привет, Октагон!</h1>');
});

// Запускаем сервер и заставляем его слушать запросы на указанном порту
// Эндпоинт для /static
app.get('/static', (req, res) => {
    res.json({
        header: "Hello",
        body: "Octagon NodeJS Test"
    });
});
// Эндпоинт для /dynamic
app.get('/dynamic', (req, res) => {
    // 1. Получаем параметры из строки запроса
    // Параметры всегда приходят как строки
    const a = req.query.a;
    const b = req.query.b;
    const c = req.query.c;

    // 2. Проверяем, что все параметры существуют и их можно преобразовать в числа
    // Функция isNaN() возвращает true, если значение НЕ является числом
    if (a === undefined || b === undefined || c === undefined) {
        // Если какой-то параметр отсутствует
        return res.json({ header: "Error" });
    }

    const numA = Number(a);
    const numB = Number(b);
    const numC = Number(c);

    if (isNaN(numA) || isNaN(numB) || isNaN(numC)) {
        // Если какое-то значение не является числом
        return res.json({ header: "Error" });
    }

    const result = (numA * numB * numC) / 3;
    res.json({
        header: "Calculated",
        body: result.toString() 
    });
});
app.listen(PORT, () => {
    console.log(`Сервер запущен и доступен по адресу: http://localhost:${PORT}`);
});