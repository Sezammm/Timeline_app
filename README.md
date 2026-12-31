# KIS Update Timeline

**English** · [Русский](README.ru.md) · [Changelog](CHANGELOG.md)

[![Release](https://img.shields.io/github/v/release/Sezammm/Timeline_app?color=23836d&label=Release)](https://github.com/Sezammm/Timeline_app/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/Sezammm/Timeline_app/total?color=356cb5&label=Downloads)](https://github.com/Sezammm/Timeline_app/releases)
![Windows x64](https://img.shields.io/badge/Windows-x64-146bc4)
![Rust](https://img.shields.io/badge/Rust-MSVC-b35429)
![Tauri 2](https://img.shields.io/badge/Tauri-2-16718a)
[![MIT](https://img.shields.io/badge/License-MIT-596477)](LICENSE)

KIS Update Timeline shows when Kaspersky database updates are due on Windows and Debian. Choose New York, Ulan-Ude or UTC to see the next event and the time remaining. One executable covers both standard and daylight saving time.

[Download v2.0.0](https://github.com/Sezammm/Timeline_app/releases/tag/v2.0.0) · [Release notes](docs/releases/v2.0.0.md) · [Original seasonal editions](https://github.com/Sezammm/Timeline_app/releases/tag/v1.0.0)

![KIS Timeline showing the 12:20 archive check in New York and two estimated Debian transfer times](docs/images/timeline-v2.webp)

At 12:20 in this example, the yellow row marks the scheduled ZIP check. The two teal rows show estimated transfer times if a fresh database is available on the first attempt. The widget uses the local clock and a built-in schedule. It never connects to servers or verifies job completion.

## Using the widget

1. Download `KIS-Timeline-v2.0.0.exe` from the release assets. The application was tested on Windows 11 Pro x64 with WebView2. The interface is in Russian.
2. Select **Нью-Йорк** (New York), **Улан-Удэ** (Ulan-Ude) or **UTC**. The schedule, estimates and countdown update together.
3. Select any row for timing and workflow details. **Справка о проверках** explains background checks performed by the external automation.
4. Use the mouse wheel over the header to change background transparency. The window remembers its size and position. The widget also retains the selected time zone and transparency.
5. Close the window to hide it in the system tray. Left-click the tray icon to restore it or choose **Выход** to quit.

## How to read the schedule

The 13 rows combine 11 scheduled entries and two estimates. Times below are in New York. The download starts at 22:00 in Ulan-Ude throughout the year.

| Standard time | Daylight time | Host | Scheduled activity |
|---|---|---|---|
| 09:00 | 10:00 | Win7 | Kaspersky Update Utility starts the download. |
| 10:50 | 11:50 | Win7 | Check for files left in the temporary directory. |
| 11:15 | 12:15 | Win7 | Retry via CLI if the database directory is empty. |
| 12:00 | 13:00 | Win7 | Package the databases for MEGA and Vultr. |
| 12:20 | 13:20 | Win7 | Start ZIP checks and send a report to Vultr. Checks repeat every 15 minutes within a 9.5-hour window. |
| 13:00 | 14:00 | Win7 | Send the archive to Vultr over SFTP if needed. |
| 14:15–18:15 | 15:15–19:15 | Debian | Check MEGA and Vultr hourly, up to five scheduled runs each day. |

### When the database changes

Debian prepares and verifies a new release outside `Out`. It moves the old directories to `Previous`, waits for Syncthing to confirm an empty local index, then waits another ten minutes before moving the new directories from `Stage` into `Out`. A final check against `LastGood` precedes removal of `Previous`.

The widget estimates these moves at about 11 and 21 minutes after the first scheduled check. A later successful check shifts both times. Select either teal row for all five estimates. For example, if the second check at 15:15 EST finds the update, the estimates shift to 15:26 and 15:36 EST. If the databases have not changed, both moves are skipped.

## Verify the downloaded executable

In the download directory, run the following in PowerShell and compare the result with `SHA256SUMS.txt` from the same release.

```powershell
Get-FileHash -LiteralPath .\KIS-Timeline-v2.0.0.exe -Algorithm SHA256
```

## Build on Windows

Use Git, Node.js 24 with npm, stable Rust with the MSVC toolchain, the Windows SDK, Microsoft C++ Build Tools and WebView2. See the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/).

```powershell
git clone --branch v2.0.0 https://github.com/Sezammm/Timeline_app.git
Set-Location Timeline_app
npm.cmd ci
node .\scripts\Build-KIS-v2.cjs
```

The script runs the local Tauri CLI, prints the executable path and calculates its SHA-256. It leaves release assets untouched. By default, compilation uses `src-tauri/target`. To put build outputs and temporary files on a separate drive, pass a directory as an argument.

```powershell
node .\scripts\Build-KIS-v2.cjs "E:\GitHub\Timeline-app\Builds\version-2.0"
```

For a development preview run `npm.cmd run tauri dev`. The active interface and UTC schedule live in `src/index.html`. Window settings live in `src-tauri/tauri.conf.json` and tray behavior in `src-tauri/src/main.rs`. For the historical build script and seasonal presets, use the [v1.0.0 source tree](https://github.com/Sezammm/Timeline_app/tree/v1.0.0).

[MIT License](LICENSE) · Maintained by [Sezammm](https://github.com/Sezammm).
