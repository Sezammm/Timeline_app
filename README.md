# KIS Update Timeline

A compact Windows desktop widget that shows when each stage of a Kaspersky antivirus database update is scheduled to run across two sites, Ulan-Ude and New York City.

**Version 1.0** · Windows · Tauri 2 · Rust · HTML, CSS and JavaScript

![Winter schedule with the 13:30 New York archive check highlighted in yellow](docs/images/timeline-winter.webp)

In the screenshot, the New York job is scheduled to check for `bases.zip` at 13:30. If the archive is missing, the job downloads it before the 14:00 cleanup and 14:10 extraction.

## Reading the timeline

- **Orange** marks tasks on the Ulan-Ude host (`UUde`). **Blue** marks tasks on the New York host (`NYC`).
- **Yellow** marks the current time slot. The widget reads the Windows clock every five seconds. A highlighted row does not confirm that a job started or succeeded.
- Scroll the mouse wheel over the widget to adjust background opacity. Drag a window edge to resize it.

The interface uses Russian task descriptions. The widget runs locally. Separate automation scripts handle downloads, file transfers, cleanup and notifications.

## Original update schedule

Both columns show **New York local time**. The two presets account for the seasonal change in New York while Ulan-Ude stays on UTC+8 year-round.

| Winter (EST) | Summer (EDT) | Host | Scheduled action |
|---|---|---|---|
| 10:00 | 11:00 | UUde | Start downloading antivirus databases. |
| 10:50 | 11:50 | UUde | Alert via Pushbullet or Telegram if files remain in `Temp`. |
| 11:15 | 12:15 | UUde | Retry the download through the CLI if `Bases` is empty. |
| 12:00 | 13:00 | UUde | Package the databases, distribute archive copies and remove old files. |
| 12:40 | 13:40 | UUde | Upload `bases.zip` to the FTP host. |
| 13:30 | 14:30 | NYC | Download the archive if it is missing locally. |
| 14:00 | 15:00 | NYC | Clear `C:\KISbases\Out`. |
| 14:10 | 15:10 | NYC | Extract the new databases into `C:\KISbases\Out`. |

## Run on Windows

Install Git, Node.js with npm, Rust with the MSVC toolchain, Microsoft C++ Build Tools with the Windows SDK, and the WebView2 runtime. See the [Tauri setup guide for Windows](https://v2.tauri.app/start/prerequisites/).

Clone the repository and install the dependencies in PowerShell.

```powershell
git clone https://github.com/Sezammm/Timeline_app.git
Set-Location Timeline_app
npm.cmd ci
```

### Automated build for both editions

The repository includes a Node.js build script that generates both seasonal Windows executables from the same interface.

Run the following command from the repository root after installing the dependencies.

```powershell
node .\scripts\Build-KIS-v1.cjs
```

The script performs the following operations.

- Validates application versions and seasonal schedules.
- Creates an isolated temporary build directory.
- Builds the summer and winter editions using Tauri.
- Preserves the original source files.
- Generates SHA-256 checksums for both executables.

The output directory is displayed when the build completes.

### Release files

| File | Description |
|---|---|
| KIS-Timeline-v1.0.0-Summer.exe | New York daylight saving time schedule |
| KIS-Timeline-v1.0.0-Winter.exe | New York standard time schedule |
| SHA256SUMS.txt | SHA-256 checksums for release verification |

[Download version 1.0.0](https://github.com/Sezammm/Timeline_app/releases/tag/v1.0.0)

### Development preview

```powershell
npm.cmd run tauri dev
```

Version 1.0 uses separate seasonal schedules. Select the appropriate executable for New York local time.

## Customize the schedule

Edit the `events` array in the relevant seasonal HTML file. Each entry contains a 24-hour time, a host label and a task description. Keep the entries in chronological order. If you change the summer schedule, update `src/index.html` to match it. The automated build expects eight entries and a one-hour seasonal difference.

---

Developed by [Sezammm](https://github.com/Sezammm).
