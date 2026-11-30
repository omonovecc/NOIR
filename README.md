# NOIR

A sharp, monochrome desktop music player for Windows 10/11.

NOIR is an independent redesign and desktop-player starter based on the MIT-licensed SoundCloud-Desktop project by zxcloli666. It keeps its own name, visual identity and implementation. The upstream project is not affiliated with NOIR.

## Current state

The first commit establishes the NOIR visual shell and interactive local-library prototype:
- monochrome interface with a compact navigation rail and full player
- searchable demo library, liked tracks and queue
- local audio file import and playback
- responsive layout and keyboard-friendly controls

Online catalog, account sync, recommendations, lyrics providers and native Windows integrations are not enabled in this starter yet. They require their own service/API integration and testing.

## Development

Requirements: Node.js 20+, npm, Rust stable and the Tauri 2 Windows prerequisites.

```bash
npm install
npm run tauri dev
```

Build a Windows installer:

```bash
npm run tauri build
```

## Attribution and license

This project is inspired by and derives its starting point from [SoundCloud-Desktop](https://github.com/zxcloli666/SoundCloud-Desktop), Copyright (c) 2025, by zxcloli666, distributed under the MIT License. The upstream license is preserved in [LICENSE](./LICENSE).

NOIR branding, layout and original files in this repository are maintained separately. SoundCloud is a trademark of its respective owner; NOIR is not an official SoundCloud product.
