# User API with MongoDB

Простой API для управления списком пользователей на Node.js + Express + MongoDB.

## Установка

1. Скопируйте `.env.example` в `.env` и заполните `MONGODB_URI`.
2. Установите зависимости:

```bash
npm install
```

3. Запустите сервер:

```bash
npm start
```

## Маршруты

- `POST /api/users` — создать пользователя
- `GET /api/users` — получить список пользователей
- `GET /api/users/:id` — получить пользователя по ID
- `PATCH /api/users/:id` — обновить пользователя
- `DELETE /api/users/:id` — удалить пользователя

## Пример тела запроса для создания

```json
{
  "first_name": "Ivan",
  "last_name": "Ivanov",
  "age": 30
}
```
