# KIS Update Timeline

**English** · [Русский](README.ru.md) · [Changelog](CHANGELOG.md)

[![Release](https://img.shields.io/github/v/release/Sezammm/Timeline_app?color=23836d&label=Release)](https://github.com/Sezammm/Timeline_app/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/Sezammm/Timeline_app/total?color=356cb5&label=Downloads)](https://github.com/Sezammm/Timeline_app/releases)
![Windows x64](https://img.shields.io/badge/Windows-x64-146bc4)
![Rust](https://img.shields.io/badge/Rust-MSVC-b35429)
![Tauri 2](https://img.shields.io/badge/Tauri-2-16718a)
[![MIT](https://img.shields.io/badge/License-MIT-596477)](LICENSE)

## Version 2.1.0

This Windows widget shows the daily Kaspersky database update schedule and counts down to the next event. It uses the computer clock and runs offline. Highlighted events show scheduled times. Check the automation logs for actual results. The interface is in Russian.

[Download for Windows x64](https://github.com/Sezammm/Timeline_app/releases/latest) · [Release notes](docs/releases/v2.1.0.md) · [Previous releases](https://github.com/Sezammm/Timeline_app/releases)

![New York schedule after midnight with Debian cache cleanup highlighted at 02:37](docs/images/timeline-v2.1.webp)

## Reading the timeline

The screenshot shows 00:50 on January 1 in New York. The December 31 cycle is still active, with 1 hour 47 minutes until cache cleanup at 02:37. **⁺¹** marks the calendar day after the cycle date. The widget switches cycles at 07:38 UTC, after the cleanup minute.

- Choose New York, Ulan-Ude, Debian or UTC. New York follows daylight saving time. Debian uses UTC−4 year-round.
- Select a row for details and related scripts. Open **Справочник скриптов**, choose a host and search by filename, path or job. Paths and usernames are examples.
- **≈** marks an estimate. Select **5 попыток** to compare transfer estimates for all five checks. Transfers are skipped when no eligible new release is available.
- Expand **Обслуживание и контроль** for the freshness cutoff and cleanup times. **Справка о проверках** explains recurring checks.
- Scroll over the header to adjust opacity, or hold Shift while scrolling over the list. Closing the window hides it in the tray. Select **Выход** to quit. Window size, position, time zone and opacity persist.

| UTC | Event |
|---|---|
| 14:00 | Kaspersky Update Utility download |
| 15:50 | Check the temporary folder |
| 16:15 | CLI fallback if no database subfolder changed within 36 hours |
| 17:00 | Prepare three ZIP copies and start the Vultr monitoring window |
| 17:05 | Check the archive every five minutes through 02:50 ⁺¹. Early SFTP may start before 18:00 |
| 18:00 | Scheduled SFTP fallback |
| 19:15–23:15 | Five hourly Debian checks of MEGA and Vultr |
| 00:15 ⁺¹, 00:37 ⁺¹, 07:37 ⁺¹ | Freshness cutoff, Vultr archive cleanup and Debian cache cleanup |

## Verify and build

Compare the result with SHA256SUMS.txt from the same release.

```powershell
Get-FileHash -LiteralPath .\KIS-Timeline-v2.1.0.exe -Algorithm SHA256
```

The app requires WebView2. Install Node.js 24, Rust MSVC and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/). From the project root, run this in PowerShell 7

```powershell
npm.cmd ci && node .\scripts\test-timeline.cjs && node .\scripts\Build-KIS-v2.cjs
```

[MIT](LICENSE) · [Sezammm](https://github.com/Sezammm)
