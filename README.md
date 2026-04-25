# Single Click Play

A Spicetify extension that lets you play Spotify tracks with a single click instead of double click.

## Features

- Single-click playback for track rows
- Works across multiple Spotify UI variants
- Locale-independent button detection
- Does not interfere with Ctrl, Shift, Alt, or Meta clicks
- No polling or background intervals

## Installation

Copy `singleClickPlay.js` to your Spicetify Extensions folder:

```bash
cp singleClickPlay.js ~/.config/spicetify/Extensions/
spicetify config extensions singleClickPlay.js
spicetify apply
```

Restart Spotify after applying.

## Notes

Spotify updates may change the internal UI structure. This extension uses multiple fallbacks, but major Spotify UI updates can still require fixes.

## Author

remn9k


