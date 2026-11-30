# NOIR

A sharp, monochrome desktop music player for Windows 10 and 11.

NOIR is a separate project with its own name, interface and visual identity. Its initial concept was inspired by the MIT-licensed [SoundCloud-Desktop](https://github.com/zxcloli666/SoundCloud-Desktop) project by zxcloli666. NOIR is not affiliated with SoundCloud.

## Included in this build

- Dark monochrome desktop interface and compact playback bar.
- Local audio import and playback for formats supported by the installed WebView/browser.
- Imported audio files stored in IndexedDB so they remain available after restarting the app.
- Search, sorting, liked tracks and queue.
- Create playlists, add/remove tracks, import and export M3U playlist files.
- Six-band Web Audio equalizer with presets.
- Per-track lyrics/notes editor (manual text; no automatic lyrics provider).
- Keyboard shortcuts: Space play/pause, left/right seek, up/down volume, N next track.
- Tauri 2 Windows desktop shell and a Windows build workflow.

## Not included yet

- SoundCloud online search, account sign-in, stream playback and recommendations.
- Automatic lyrics fetching or synchronized lyrics.
- Spotify/Apple Music integration, cloud sync and remote playlist import.
- Native Windows media-session and system-tray integration.

These require separate service/API integrations and additional native implementation. Demo catalogue entries are placeholders; actual playback requires importing local audio files.

## Development

Requirements: Node.js 20+, npm, Rust stable and the Tauri 2 Windows prerequisites.

```bash
npm install
npm run tauri dev
```

Build Windows installers:

```bash
npm run tauri build
```

## Attribution and license

The initial NOIR project concept was inspired by [SoundCloud-Desktop](https://github.com/zxcloli666/SoundCloud-Desktop), Copyright (c) 2025, distributed under the MIT License. The upstream MIT license text is preserved in [LICENSE](./LICENSE).

NOIR's branding and interface are maintained separately. SoundCloud is a trademark of its respective owner.
