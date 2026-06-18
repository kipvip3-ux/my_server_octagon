const express = require('express');
const db = require('./db.js'); // Подключаем наш файл с настройками БД
const app = express();
const PORT = 3000;

// Middleware для автоматического парсинга JSON в теле запроса
app.use(express.json());

// ===== МАРШРУТЫ =====

// 1. Главная страница (остается)
app.get('/', (req, res) => {
    res.send('<h1>Привет, Октагон!</h1>');
});

// 2. GET /static (из 2-го задания)
app.get('/static', (req, res) => {
    res.json({ header: 'Hello', body: 'Octagon NodeJS Test' });
});

// 3. GET /dynamic (из 2-го задания)
app.get('/dynamic', (req, res) => {
    const a = req.query.a;
    const b = req.query.b;
    const c = req.query.c;

    if (a === undefined || b === undefined || c === undefined) {
        return res.json({ header: 'Error' });
    }

    const numA = Number(a);
    const numB = Number(b);
    const numC = Number(c);

    if (isNaN(numA) || isNaN(numB) || isNaN(numC)) {
        return res.json({ header: 'Error' });
    }

    const result = (numA * numB * numC) / 3;
    res.json({ header: 'Calculated', body: result.toString() });
});

// ===== НОВЫЕ МАРШРУТЫ ДЛЯ РАБОТЫ С БД =====

// 4. GET /getAllItems — получить все записи
app.get('/getAllItems', (req, res) => {
    const query = 'SELECT * FROM Items';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Ошибка при получении данных:', err.message);
            return res.status(500).json({ error: 'Ошибка сервера' });
        }
        // Отправляем массив объектов (даже если он пустой)
        res.json(results);
    });
});

// 5. POST /addItem — добавить новую запись
app.get('/addItem', (req, res) => {
    const name = req.query.name;
    const desc = req.query.desc;

    // Проверяем, что параметры переданы
    if (name === undefined || desc === undefined) {
        return res.json(null); // Возвращаем null, как в задании
    }

    const query = 'INSERT INTO Items (name, desc) VALUES (?, ?)';
    db.query(query, [name, desc], (err, result) => {
        if (err) {
            console.error('Ошибка при добавлении:', err.message);
            return res.status(500).json(null);
        }

        // Получаем добавленный объект, чтобы вернуть его
        const newItemQuery = 'SELECT * FROM Items WHERE id = ?';
        db.query(newItemQuery, [result.insertId], (err, rows) => {
            if (err || rows.length === 0) {
                return res.json({}); // Пустой объект, если не нашлось
            }
            res.json(rows[0]); // Возвращаем добавленный объект
        });
    });
});

// 6. POST /deleteItem — удалить запись по id
app.post('/deleteItem', (req, res) => {
    const id = req.query.id;

    if (id === undefined || isNaN(Number(id))) {
        return res.json(null); // Неверный параметр
    }

    // Сначала ищем запись, которую будем удалять
    const findQuery = 'SELECT * FROM Items WHERE id = ?';
    db.query(findQuery, [id], (err, rows) => {
        if (err || rows.length === 0) {
            return res.json({}); // Объект не найден
        }

        const deletedItem = rows[0]; // Сохраняем объект для ответа

        // Удаляем запись
        const deleteQuery = 'DELETE FROM Items WHERE id = ?';
        db.query(deleteQuery, [id], (err) => {
            if (err) {
                console.error('Ошибка при удалении:', err.message);
                return res.status(500).json(null);
            }
            // Возвращаем удаленный объект
            res.json(deletedItem);
        });
    });
});

// 7. POST /updateItem — обновить запись по id
app.post('/updateItem', (req, res) => {
    const id = req.query.id;
    const name = req.query.name;
    const desc = req.query.desc;

    // Проверяем, что все параметры переданы и id — число
    if (id === undefined || name === undefined || desc === undefined || isNaN(Number(id))) {
        return res.json(null);
    }

    // Проверяем, существует ли запись с таким id
    const findQuery = 'SELECT * FROM Items WHERE id = ?';
    db.query(findQuery, [id], (err, rows) => {
        if (err || rows.length === 0) {
            return res.json({}); // Объект не найден
        }

        // Обновляем запись
        const updateQuery = 'UPDATE Items SET name = ?, desc = ? WHERE id = ?';
        db.query(updateQuery, [name, desc, id], (err) => {
            if (err) {
                console.error('Ошибка при обновлении:', err.message);
                return res.status(500).json(null);
            }

            // Получаем обновленный объект для ответа
            const updatedItemQuery = 'SELECT * FROM Items WHERE id = ?';
            db.query(updatedItemQuery, [id], (err, rows) => {
                if (err || rows.length === 0) {
                    return res.json({}); // Пустой объект
                }
                res.json(rows[0]); // Возвращаем обновленный объект
            });
        });
    });
});

// ===== ЗАПУСК СЕРВЕРА =====
app.listen(PORT, () => {
    console.log(`Сервер запущен по адресу: http://localhost:${PORT}`);
});