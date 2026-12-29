# GlassWave version history

## v0.2.1 — Windows build pipeline
- Preserved the existing v0.2.0 player UI and features.
- Added a GitHub Actions Windows build workflow using Node.js 22 LTS.
- The workflow creates and uploads `GlassWave-Setup-0.2.1.exe` as a downloadable build artifact.
- No claim is made that this source archive itself is an installer.

## v0.2.0 — Rebuilt prototype
- Initial rebuilt Electron desktop prototype.
- Translucent rounded-glass playlist panel.
- Horizontal song carousel directly above playback controls.
- Video/visualizer stage, track editor, lyrics panel, and playback controls.
- NSIS installer configuration.
- Archived original source ZIP: `GlassWave-versions/GlassWave-v0.2.0-source.zip`.

## Versioning rule
Every future UI or feature revision gets a new version number, a separate source ZIP, and an entry here describing changes. Previous version archives are kept unchanged so they can be restored.
