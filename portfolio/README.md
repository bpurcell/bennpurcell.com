# Bennington Crafts portfolio

Static single-page portfolio for https://bennpurcell.com/portfolio/.

## Content and generation

Edit `content.json`, then run `python3 portfolio/build.py` from the repository root.
The generated `index.html`, CSS, JavaScript, and assets are served directly by GitHub Pages. No runtime API, access token, or framework is required.

Add approved artwork photos under `assets/`. Each `works` entry has:

```json
{
  "title": "Title supplied by the artist",
  "medium": "Wood turning",
  "image": "assets/piece.jpg",
  "alt": "A factual description of the photographed piece",
  "description": "Optional artist-supplied description",
  "url": "https://www.instagram.com/p/POST_ID/"
}
```

Use the artist's titles and descriptions; omit unknown dates, dimensions, prices, and availability. With no artwork entries, the page offers a link to the studio's Instagram journal instead of displaying invented work. The hero SVG is a decorative material study, not a photograph of an artwork.

The gallery supports medium filters, an accessible native-dialog viewer, previous/next controls, Escape, and arrow keys. Images remain directly accessible without JavaScript. Reduced-motion settings disable animation.

## Source

Artist name and Instagram handle supplied by the owner. Disciplines taken from the public `bennington_crafts` Instagram biography on 2026-12-22. Instagram's public profile did not expose usable post images in this session. Artwork ingestion remains pending owner-supplied photos.

## Publishing

Commit only intended changes to this directory and the homepage navigation, then push the repository's `gh-pages` branch. Preserve the root CNAME and unrelated in-progress work.
