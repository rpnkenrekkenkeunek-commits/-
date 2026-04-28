# Rust Server Admin Panel

Современная веб-панель администратора для управления серверами игры Rust.

![Dark Theme](https://img.shields.io/badge/theme-dark-1a1d23)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## Возможности

- **Дашборд** — метрики сервера в реальном времени (игроки, FPS, CPU, RAM)
- **Таблица игроков** — аватары, Steam ID, пинг, действия (кик, бан, телепорт, инвентарь)
- **Живая консоль** — логи с подсветкой, ввод команд
- **Боковая панель** — навигация с иконками (Дашборд, Игроки, Консоль, Плагины, Настройки, Логи)
- **Тёмная тема** — графитовый фон, стеклянные карточки, ржаво-оранжевые и стально-синие акценты
- **Адаптивный дизайн** — корректное отображение на различных разрешениях

## Запуск

Откройте `index.html` в браузере. Зависимости загружаются через CDN (Google Fonts, Font Awesome).

## Технологии

- HTML5 + CSS3 (CSS Variables, Grid, Flexbox, backdrop-filter)
- Vanilla JavaScript (без фреймворков)
- Inter + JetBrains Mono (шрифты)
- Font Awesome 6 (иконки)

## Структура

```
├── index.html    # Основная разметка
├── styles.css    # Стили и тема
├── app.js        # Логика и симуляция данных
└── README.md
```
