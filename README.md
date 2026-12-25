# Forever Yours 🌹

An interactive 3D WebGL blooming rose written in vanilla JavaScript, GLSL, and Canvas 2D — featuring 40 non-clipping Fibonacci-spiral petals inscribed with **"I love you" across 143 languages**, synced music and timed lyrics, pinpoint velvet rim shimmer, and 8 customizable color themes.

**Live Website:** [https://yxshh07.github.io/forever-yours/](https://yxshh07.github.io/forever-yours/)

## Highlights

- **Botanical 3D Rose Geometry:** 40 golden-angle spiral petals sculpted with tangent-angle integration so every petal stays free of clipping from tight rosebud to full bloom, joined flush into a contoured green rose hip, 5 pointed sepals, a curved thorned stem, and veined leaves.
- **143-Language Petal Typography:** High-resolution (`2048×2048`) procedural textures wrap `"I love you"` across 143 languages in alternating white and pink curved rows with aspect-corrected UV mapping all the way to the rounded petal tips.
- **Velvet Shading & Post-Processing:** Custom WebGL shaders with subsurface backlighting, subtle radial petal venation, satin sheen, aspect-corrected pinpoint rim shimmer, off-screen Gaussian bloom, and ACES filmic tone mapping.
- **Synced Music & Lyrics Finale:** Plays an edited instrumental flute prelude and vocal sequence from *Salaam-E-Ishq* with timed background lyrics, closing with a gentle zoom-in and ambient twilight bokeh and stardust particles. If browser autoplay is blocked, the rosebud pauses cleanly while continuing to rotate until tapped.
- **Responsive Desktop & Mobile Controls:** Smooth inertial drag orbit, mouse-wheel and multi-touch pinch zoom, and non-blocking UI overlays tuned for mobile browsers.

## Controls

- **Rotate:** Click and drag (or single-finger swipe on mobile)
- **Zoom:** Mouse scroll wheel or two-finger pinch
- **Inspect Petal:** Hover over any petal on desktop to view the languages and phrases
- **Settings Menu (`☰`, bottom-right):**
  - **Replay** — Restart the bloom, stem growth, music, and lyrics from the beginning
  - **Zoom: Auto / Free** — Toggle automatic cinematic camera framing and end-of-song close-up zoom
  - **Bloom** — Scrub across any stage of the bloom and audio timeline
  - **Theme** — Switch between 8 color palettes (*Neon Rose & Cyan*, *Velvet Crimson & Gold*, *Sunset Amber & Coral*, *Champagne Gold & Rose*, *Emerald Dew & Mint*, *Moonlight Sapphire*, *Aurora Orchid*, *Royal Blossom*)
  - **Spin: On / Off** — Toggle automatic flower rotation
  - **Petal Code** — Open the live petal typography and shape formula drawer

## Project Structure

- `index.html` — Page markup, settings menu, lyrics container, and cache-busted asset loading
- `styles.css` — Responsive viewport layout, mobile touch handling, typography, and theme styles
- `rose.js` — WebGL renderer, custom GLSL shaders, botanical mesh builders, camera rig, touch/mouse input, and audio/lyrics sync
- `langs.js` — 143-language `"I love you"` dataset (`window.ROSE_LANGS`)
- `audio_clip.js` / `salaam_clip.mp3` — Synced audio clip

## Run Locally

Serve the directory over any static HTTP server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
