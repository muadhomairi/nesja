# NESJA unified design

www.nesja.ai, NESJA.OS and NESJA Engage share one design: the NESJA brand guidelines as implemented in NESJA Engage V1.1.7
(tag `v1.1.7-rc1` in muadhomairi/nesja-engage). `nesja-tokens.json` is a copy of that token set, kept as the reference.
Change it in Engage first, then mirror it here and in NESJA.OS.

The website keeps its dark Midnight Core look and all of its content. What it shares with the products:

- Accent: Sky `#57C2E9` (`--teal` token, so `text-teal`, `bg-teal/10` and friends carry Sky; `sky` is an alias). Text on Sky
  fills stays Midnight. Signal Blue `#4B6BFF` is the second accent and the focus ring. Pewter `#97999A` and Charcoal
  `#222223` are available as `pewter` and `charcoal`.
- Type: Inter for text, Sora (`font-display`) for headings and the wordmark. Both self-hosted from `src/fonts`.
- Logo: the original raster NESJA symbol (`public/brand/nesja-symbol-*.png`), the same files the products use. App icon in
  `src/app/icon.png` and `apple-icon.png`.
- Radii follow V1.1.7: 6px controls (`rounded-lg`), 8px cards (`rounded-xl`), 12px panels (`rounded-2xl`), 16px (`rounded-3xl`).
