# Lề Đường Lề Đời · Life Alongside the Sidewalk

A digital memory of Hanoi's disappearing sidewalk culture.

Live site: https://vietnamese-sidewalk.github.io

## What this is

An interactive web experience preserving four small corners of Hanoi street life:

- **Trà đá vỉa hè** — sidewalk iced tea
- **Xe nước mía** — sugarcane juice cart
- **Gánh bán bánh cốm** — the bánh cốm carrier
- **Chợ cóc** — the pop-up market

Visitors land on a full-screen illustrated map of Hanoi with four glowing
memory points. Clicking a point opens that vendor's story: an interactive 3D
scan of their working space, a video interview, their personal history, and a
closing reflection.

## Structure

```
index.html        Single-page experience (map + narrative + story views)
css/style.css     Styling
js/data.js        Story content + map hotspot coordinates
js/main.js        Hotspot rendering, hash-based routing, story rendering
assets/
  static_map.png  The illustrated Hanoi map
  3d_model/*.glb  3D scans (chợ cóc temporarily reuses ganh_banh_com.glb)
  video/*.mp4     Web-optimized interview videos (720p)
```

## Notes

- 3D models render with Google's `<model-viewer>` web component.
- The `assets/interview/` originals are intentionally not committed (each file
  exceeds GitHub's 100MB limit). Web-optimized 720p copies live in
  `assets/video/`. Re-generate with:

  ```bash
  ffmpeg -i assets/interview/NAME.mp4 -vf "scale='min(1280,iw)':-2" \
    -c:v libx264 -preset veryfast -crf 30 -c:a aac -b:a 128k \
    -movflags +faststart assets/video/NAME.mp4
  ```

- To replace the temporary chợ cóc model, drop a `cho_coc.glb` into
  `assets/3d_model/` and update the `model` path in `js/data.js`.

## Adjusting hotspot positions

Each story in `js/data.js` has a `hotspot: { x, y }` value expressed as a
percentage of the map image. Nudge these numbers to fine-tune where each
clickable point sits over its pin.
