# NESJA unified design

www.nesja.ai, NESJA.OS and NESJA Engage share one brand: the **NESJA.OS Brand Guidelines Poster V1.0**, authoritative since
Project Accelerate Phase II (3 Dec 2026). Primary palette: Midnight Core `#0C1324`, Neural Teal `#12C6C2`, Signal Blue `#4B6BFF`,
Cloud White `#F5F7FB`, Slate Graphite `#5B6678`, Soft Silver `#C9D1DC`. Engage V1.1.4 to V1.1.7 had moved the accent to
Sky `#57C2E9` with Pewter and Charcoal; that drift is corrected here and in NESJA.OS. `nesja-tokens.json` is the older Engage
V1.1.7 component token set (spacing, radii, type scale) and is kept for those values only; its Sky colour entries are superseded.

The website keeps its dark Midnight Core look and all of its content. What it shares with the products:

- Accent: Neural Teal `#12C6C2` (`--teal` token: `text-teal`, `bg-teal/10`; `sky` is a legacy alias of it). Text on Teal
  fills stays Midnight (8.7:1). Signal Blue `#4B6BFF` is the second accent and the focus ring. `pewter` and `charcoal` are
  legacy aliases of Slate Graphite and Midnight Core.
- Type: Inter for text, Sora (`font-display`) for headings and the wordmark. Both self-hosted from `src/fonts`.
- Logo: the original raster NESJA symbol (`public/brand/nesja-symbol-*.png`), the same files the products use. App icon in
  `src/app/icon.png` and `apple-icon.png`.
- Radii follow V1.1.7: 6px controls (`rounded-lg`), 8px cards (`rounded-xl`), 12px panels (`rounded-2xl`), 16px (`rounded-3xl`).
