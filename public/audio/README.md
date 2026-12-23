# Audio Assets Guide

This folder holds the locally hosted, royalty-free audio files used by the invitation via the HTML5 Audio API.

## Included Files (Original Procedurally Synthesized Royalty-Free WAVs)

- `ambient-romantic.wav` — Soft, slow ambient felt-piano & warm shimmer pad loop (safe for commercial and personal use, zero copyrighted material).
- `seal-break.wav` — Delicate wax seal tap & subtle metallic shimmer.
- `envelope-open.wav` — Soft handmade cotton paper slide & gentle air swell.
- `transition-chime.wav` — Warm crystalline chord transition cue.

## How to Replace with Your Own Licensed Music

1. Obtain a legally licensed MP3/M4A/WAV instrumental track (for example from Artlist, Epidemic Sound, Musicbed, or Pixabay Music).
2. Drop it into this folder (e.g., `public/audio/background-music.mp3`).
3. Update `audio.backgroundMusic` inside `src/data/weddingData.js`:

```js
audio: {
  backgroundMusic: '/audio/background-music.mp3',
  musicTitle: 'Your Song Title',
  // ...
}
```

## Autoplay & Error Handling

- Browsers block automatic audio playback until a user interacts with the page.
- Audio begins **only** after clicking the envelope (`Tap to Open`) or the floating music control.
- If a file is missing or fails to load, the UI honestly reports that audio is unavailable rather than pretending music is playing.
