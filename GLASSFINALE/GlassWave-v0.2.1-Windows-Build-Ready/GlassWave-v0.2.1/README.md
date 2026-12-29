# GlassWave 0.2 — Windows desktop player

GlassWave is an Electron desktop music/video player prototype centered on the visual layout requested: a full-window video or visualizer backdrop, a translucent rounded-glass playlist panel, and a horizontally sliding song carousel placed immediately above the playback controls.

## First-time setup on Windows

1. Install the current Node.js **LTS** release from https://nodejs.org/ (include the default PATH option).
2. Extract the `GlassWave` folder somewhere writable, such as Desktop.
3. Double-click **`setup-windows.cmd`**.
4. The setup script installs dependencies, attempts to approve Electron's required install scripts on npm versions that enforce script approvals, rebuilds Electron, checks that `electron.exe` exists, and starts GlassWave.

You can also run the setup from Command Prompt with:

```cmd
setup-windows.cmd
```

## Build a Windows installer

After setup succeeds, double-click **`build-windows.cmd`**, or run:

```cmd
npm.cmd run dist
```

The Windows installer will be written to `release\GlassWave-Setup-0.2.0.exe`. The installer is built on the Windows computer; this source ZIP does not contain a precompiled Electron runtime or a ready-made installer.

## Current prototype features

- Full-window visual/video stage with atmospheric animated background.
- Rounded, translucent frosted-glass playlist panel.
- Horizontal swipe/trackpad/shift-wheel song carousel directly above the playback controls.
- Play/pause, previous/next, shuffle, repeat, seek, mute, and 10-second skip controls.
- Local playlist persistence in the app profile.
- Add tracks with title, artist, direct audio URL, video URL, and lyrics.
- Save a YouTube, SoundCloud, or direct MP4/WebM/OGG visual match per track.
- Open YouTube or Google video searches for official videos and live performances.
- Lyrics panel and fullscreen video stage.
- NSIS Windows installer configuration with Start Menu and Desktop shortcuts.

## Important integration status

This is a desktop prototype, not yet a fully authorized Spotify, YouTube Music, or SoundCloud client. Source buttons open the services in the browser. Importing private playlists, controlling playback inside those services, and automatic cross-service video matching require provider APIs/OAuth and any required provider approvals. GlassWave does not ask for service passwords or scrape private account sessions.

For audio playback in this prototype, use a direct audio-file URL. YouTube videos are embedded as muted visual backgrounds; they are not used as the audio source. Lyrics are editable text; synchronized lyrics require a timestamped lyrics provider or data source.

## Troubleshooting

- If Windows says `npm` is not recognized, close and reopen Command Prompt after installing Node.js.
- If PowerShell blocks `npm.ps1`, use Command Prompt or the included `.cmd` files.
- If Electron's `electron.exe` is missing after setup, keep the folder intact and send the complete output from `setup-windows.cmd`. Do not run `npm audit fix --force` as a workaround.
