# 禅 · Zeno · Bio Link Site

Guns.lol-style personal bio link page for **@ZenoRealWebs** — Bloodmoon × Anime theme.

## Features
- Splash "Tap anywhere to enter" with 禅 (Zen) kanji
- Bloodmoon background, falling red sakura petals + bats
- Anime banner video (looped, muted)
- Avatar with animated blood-red ring, glow, drip + online status
- Cinzel Decorative gothic name "Wanna Know **Zeno**"
- Bio card + stats (visit counter, member since)
- 5 social/site link buttons — each with its own accent icon:
  - Telegram (blue)
  - Discord (purple)
  - zenoxs.com (red)
  - faah.pro (gold)
  - railway.cards (gold)
- Bottom music player — Glass Animals "Heat Waves"
- Custom red cursor on desktop, subtle parallax tilt
- Fully responsive (mobile + desktop), reduced-motion friendly
- Cache headers configured for Netlify, Vercel and Cloudflare Pages

## Deploy on Netlify (mobile-friendly)

1. Phone me ZIP extract karo (ZArchiver / RAR app)
2. Browser me khol: **https://app.netlify.com/drop**
3. Sign up free (Google / GitHub)
4. **"Browse to upload"** tap karo
5. Extracted folder ke andar wali **saari files** select karo:
   ```
   index.html, css/, js/, assets/, audio/,
   netlify.toml, _headers, vercel.json, README.md
   ```
6. Done — `xyz.netlify.app` URL mil jayegi

### Custom domain
1. Site dashboard → "Domain settings" → "Add custom domain"
2. Apna domain enter karo (zenoxs.com / faah.pro / etc.)
3. Apne domain registrar (GoDaddy/Namecheap/Hostinger) ke DNS me:
   - `A` record → `75.2.60.5`
   - `CNAME` (www) → `apnapp.netlify.app`
4. SSL (Let's Encrypt) free + automatic

## Customize

- **Avatar** — replace `assets/avatar.jpg` and `assets/avatar.webp`
- **Banner** — replace `assets/banner.mp4` (also `.webm` and poster `.webp/.jpg`)
- **Audio** — replace `audio/song.mp3`. Update `<div class="p-title">` in `index.html` for label.
- **Links** — edit the `.links` section in `index.html`. Each `<a class="lk lk-XXX">` is a link card.
- **Theme** — edit CSS variables at the top of `css/style.css`:
  ```
  --blood: #b81b2a;     /* main red */
  --blood-2: #ff3a4e;   /* bright red */
  --bg-1: #0a0203;      /* page background */
  ```

## Performance
- First-paint payload < 150 KB (audio loads only after splash click)
- Banner: 110 KB MP4 (vs 2.7 MB GIF original) — ~25× smaller
- Audio: 96 kbps MP3 (~2.85 MB)
- All icons inline SVG (no Font Awesome CDN)
- Long-cache headers (1 year) for assets
- Reduced-motion media query respected

## Files
```
index.html        — main page
css/style.css     — full styling + animations
js/main.js        — splash, music player, cursor, view counter, FX
assets/           — avatar, banner video + poster
audio/song.mp3    — Heat Waves
netlify.toml      — Netlify config + cache headers
_headers          — Netlify headers (alt format)
vercel.json       — Vercel config
```

## Browser support
Chromium, Firefox, Safari (latest 2 versions). Mobile Safari + Chrome tested.
