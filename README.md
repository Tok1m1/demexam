# Корочки.есть — демонстрационный экзамен (уровень «4»)

SPA на **React (CRA, JSX)** + API **Express** + **PostgreSQL** + **JWT** (httpOnly cookie).  
Офлайн: Bootstrap и React в сборке, **без CDN**.

## Структура

```text
demexam/
├── client/          React (JSX), npm start / npm run build
├── server/          Express API :3001
├── sql/schema.sql   Таблицы БД
└── .env             Копия из .env.example
```

## Подготовка БД

1. Создайте БД `korochki` в PostgreSQL.
2. Выполните `sql/schema.sql`.
3. Скопируйте `.env.example` → `.env` и укажите пароль Postgres.

## Установка (один раз, с интернетом)

```bash
cd server
npm install

cd ../client
npm install
npm run build
```

## Запуск

### Режим разработки (2 терминала)

```bash
# Терминал 1
cd server
npm start

# Терминал 2
cd client
npm start
```

Сайт: http://localhost:3000 (прокси `/api` → :3001)

### Офлайн / как на экзамене (один процесс)

```bash
cd client
npm run build

cd ../server
set NODE_ENV=production
npm start
```

Сайт и API: http://localhost:3001

## Учётные данные

| Роль | Логин | Пароль |
|------|-------|--------|
| Админ | Admin | KorokNET |

## Картинки слайдера

Замените `client/public/img/slide1.svg` … `slide4.svg` на файлы из архива задания (можно `.jpg`), обновите пути в `client/src/components/Slider.js`.

## Git (экзамен)

```bash
git init
git add .
git commit -m "Инициализация: React + API + схема БД"
```

## Пакеты на площадке (без нового npm install)

**Server:** express, pg, jsonwebtoken, cookie-parser, bcryptjs, dotenv, cors  
**Client:** уже собранный `client/build/` + server node_modules

На экзамене: заранее `npm run build` в client, на площадке только `node server.js`.
