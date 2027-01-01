# KIS Update Timeline

[English](README.md) · **Русский** · [История изменений](CHANGELOG.md)

[![Release](https://img.shields.io/github/v/release/Sezammm/Timeline_app?color=23836d&label=Release)](https://github.com/Sezammm/Timeline_app/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/Sezammm/Timeline_app/total?color=356cb5&label=Downloads)](https://github.com/Sezammm/Timeline_app/releases)
![Windows x64](https://img.shields.io/badge/Windows-x64-146bc4)
![Rust](https://img.shields.io/badge/Rust-MSVC-b35429)
![Tauri 2](https://img.shields.io/badge/Tauri-2-16718a)
[![MIT](https://img.shields.io/badge/License-MIT-596477)](LICENSE)

## Версия 2.1.0

Виджет для Windows показывает расписание обновления антивирусных баз Kaspersky и время до ближайшего этапа. Он использует часы компьютера и работает без подключения к серверам. Подсветка показывает плановое время. Результаты заданий проверяйте в журналах.

[Скачать для Windows x64](https://github.com/Sezammm/Timeline_app/releases/latest) · [Что нового](docs/releases/v2.1.0.md) · [Предыдущие выпуски](https://github.com/Sezammm/Timeline_app/releases)

![Расписание в Нью-Йорке после полуночи. Следующее событие — очистка кеша Debian в 02:37.](docs/images/timeline-v2.1.webp)

## Как читать расписание

На снимке в Нью-Йорке уже 1 января, 00:50. Цикл 31 декабря ещё продолжается. До очистки кеша в 02:37 остаётся 1 час 47 минут. Знак **⁺¹** обозначает следующий календарный день относительно даты цикла. Новый цикл начинается после минуты очистки кеша, в 07:38 UTC.

- Выберите Нью-Йорк, Улан-Удэ, Debian или UTC. Нью-Йорк учитывает сезонный перевод часов. На Debian круглый год UTC−4.
- Нажмите на строку, чтобы увидеть подробности и связанные скрипты. В справочнике выберите узел и найдите файл по имени, пути или заданию. Пути и имена пользователей приведены для примера.
- Знак **≈** отмечает оценку. Откройте «5 попыток», чтобы сравнить время переноса для каждой проверки. Если нового подходящего выпуска нет, переноса не будет.
- Раскройте «Обслуживание и контроль», чтобы увидеть границу контроля свежести и время очистки. В «Справке о проверках» перечислены фоновые задачи.
- Колесо над заголовком меняет прозрачность. Над списком удерживайте Shift. Закрытие окна скрывает виджет в трее. Для завершения выберите «Выход». Виджет запоминает положение и размер окна, часовой пояс и прозрачность.

| UTC | Этап |
|---|---|
| 14:00 | Скачивание через Kaspersky Update Utility |
| 15:50 | Проверка Temp |
| 16:15 | Резервный запуск CLI, если в Bases нет подпапок с изменениями за последние 36 часов |
| 17:00 | Упаковка трёх копий и начало окна контроля Vultr |
| 17:05 | KIS-Watch-v4 проверяет ZIP каждые пять минут до 02:50 ⁺¹. До 18:00 возможен запрос ранней отправки |
| 18:00 | Резервный запуск SFTP |
| 19:15–23:15 | Пять ежечасных проверок Debian |
| 00:15 ⁺¹, 00:37 ⁺¹, 07:37 ⁺¹ | Граница контроля свежести, очистка архивов Vultr и кеша Debian |

## Проверка загрузки и сборка

Сравните результат с SHA256SUMS.txt из того же выпуска.

```powershell
Get-FileHash -LiteralPath .\KIS-Timeline-v2.1.0.exe -Algorithm SHA256
```

Для запуска нужен WebView2. Для сборки установите Node.js 24, Rust MSVC и [компоненты Tauri](https://v2.tauri.app/start/prerequisites/). В корне проекта выполните в PowerShell 7

```powershell
npm.cmd ci && node .\scripts\test-timeline.cjs && node .\scripts\Build-KIS-v2.cjs
```

[MIT](LICENSE) · [Sezammm](https://github.com/Sezammm)
