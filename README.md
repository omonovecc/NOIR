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
- Per-track lyrics/notes editor with LRC timestamp parsing and line highlighting for text supplied by the user.
- Keyboard shortcuts: Space play/pause, left/right seek, up/down volume, N next track.
- Web Media Session actions and track metadata for compatible Windows media controls.
- SoundCloud public track/playlist embed player and browser-based SoundCloud search.
- Lightweight local recommendations ranked from liked tracks and artists.
- Tauri 2 Windows desktop shell and a Windows build workflow.

## Not included yet

- Direct SoundCloud API search, account sign-in, native NOIR streaming controls and SoundCloud-personalized recommendations. The current Discover page uses SoundCloud's official embedded player for public URLs.
- Automatic lyrics fetching. Timed LRC highlighting is supported for lyrics text supplied by the user.
- Spotify/Apple Music integration, cloud sync and remote playlist import.
- A dedicated native Windows system-tray integration. Windows media keys/overlay use the WebView Media Session API where supported.

Direct SoundCloud API access requires registered developer credentials. SoundCloud's current app-registration guide states that an Artist Pro subscription is required to register an API application; its API uses OAuth 2.1 with PKCE and requires keeping the client secret out of the shipped frontend. A secure backend/token service is needed before adding full API search and NOIR account sign-in. Some SoundCloud tracks may be restricted from off-platform streaming. Demo catalogue entries are placeholders; local playback requires importing audio files, while SoundCloud playback uses the official embedded player.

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
