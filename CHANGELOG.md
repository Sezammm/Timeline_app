# KIS Update Timeline · Changelog

[English guide](README.md) · [Руководство на русском](README.ru.md)

## [2.1.0](docs/releases/v2.1.0.md)

- Added Debian time, next-day markers, a searchable script directory and collapsible maintenance details.
- Updated archive checks, conditional early SFTP, fallback delivery and transfer estimates.
- Added a Russian guide, language links, status badges and this changelog.
- Added the [MIT license](LICENSE) to the repository.

## [2.0.0](https://github.com/Sezammm/Timeline_app/releases/tag/v2.0.0) · 2026-12-28

### Changed

- A single Windows executable handles New York daylight saving time. Users can switch between New York, Ulan-Ude and UTC.
- The schedule now starts at 22:00 in Ulan-Ude. It covers archive checks, SFTP delivery to Vultr and five Debian checks of MEGA and Vultr.
- Estimated Syncthing transfers appear separately from scheduled jobs. Select a transfer to see times for later attempts.

### Added

- A countdown, event details and a help dialog for background checks.
- Saved time zone and transparency preferences alongside window size and position.
- A [Windows build script](https://github.com/Sezammm/Timeline_app/blob/v2.0.0/scripts/Build-KIS-v2.cjs) that prints the executable path and SHA-256.

The widget displays the plan. It does not report whether a server job succeeded.

[Compare v1.0.0 and v2.0.0](https://github.com/Sezammm/Timeline_app/compare/v1.0.0...v2.0.0)

## [1.0.0](https://github.com/Sezammm/Timeline_app/releases/tag/v1.0.0)

- Released separate Summer and Winter Windows executables for the original FTP workflow.
- Highlighted the current time slot across eight scheduled steps, from the Ulan-Ude download to extraction in New York.
- Included tray controls, adjustable background transparency and window position persistence.
