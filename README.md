# AuroraOS — Aurora Corporation

Премиальный одностраничный сайт-концепт для операционной системы AuroraOS: игровой performance-first слой, удобный интерфейс, встроенный AI-ассистент NEIVUM 0.1 и проактивная защита AI Shield.

## Запуск

Откройте `index.html` в браузере. Для локального сервера можно выполнить `python3 -m http.server 8000` из этой папки.

## Что внутри

- адаптивный лендинг для desktop и mobile;
- переключатель языка RU / EN с сохранением выбора в браузере;
- переключатель режимов Play / Create / Focus;
- расширенная секция Aurora Ecosystem с игровой библиотекой, рабочими пространствами и AI Shield;
- глубокая dark theme и отдельная 3D Lab-сцена с pointer tilt и CSS-слоями глубины;
- отдельная страница `neivum.html` для NEIVUM 0.1 с PULSAR, capability surface, архитектурой развития и early access;
- отдельная страница `technologies.html` про FrameTime, ThreadWeave, Thermal Quiet, NEIVUM Context Sync, AI Shield и Steam-ready слой;
- модальное окно заявки на private preview;
- hero-превью интерфейса AuroraOS;
- секции NEIVUM 0.1 и AI Shield;
- чистые HTML/CSS/JS без обязательных сборщиков.

Визуальная концепция намеренно самостоятельная: она не повторяет ранее сделанный сайт NEIVUM и строится вокруг идеи «calm power» — технологичность, простор и уверенная типографика.

3D-слой работает без тяжёлого движка: сцена построена на CSS perspective/transform и небольшом JavaScript для pointer tilt. На мобильных устройствах она остаётся лёгкой и адаптивной.

На страницах NEIVUM и Technologies работает общий переключатель RU / EN и сохраняется единый выбор языка.
