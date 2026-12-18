# CircleTake brand assets

Vector versions traced from the original logo artwork (which was raster images inside SVG files).
Shape match against the originals: 99.0–99.6% (mask overlap). The orange brush stroke's colour is a linear gradient; the original's fine brush texture is approximated.

## Colours

| Token | Hex | Use |
|---|---|---|
| Circle orange (gradient start) | `#DA6547` | Top-left of the circle stroke |
| Circle orange (gradient end) | `#D5814E` | Bottom-right of the circle stroke |
| Cream | `#F1EBE2` | Numerals and wordmark on dark backgrounds |
| Ink | `#191919` | Numerals and wordmark on light backgrounds; dark page background |
| Tile | `#262625` | App icon and favicon background |

## Files

| File | Use |
|---|---|
| `svg/circletake-lockup-on-dark.svg` | Main logo (circle + wordmark) on dark UI, README header in dark mode |
| `svg/circletake-lockup-on-light.svg` | Main logo on light backgrounds (GitHub light mode, docs, slides) |
| `svg/circletake-symbol-on-dark.svg` / `-on-light.svg` | Circled "01" mark alone: app top bar, loading states, avatars |
| `svg/circletake-app-icon.svg` | App icon, rounded tile, 1024 × 1024 |
| `svg/favicon.svg` | Browser tab icon (vector, works on light and dark tabs) |
| `svg/circletake-favicon-on-dark.svg` / `-on-light.svg` | The favicon artwork without a tile |
| `png/circletake-lockup-*-1220w.png`, `-2440w.png` | Raster lockups, transparent background (1x / 2x) |
| `png/circletake-symbol-*-512w.png`, `-1024w.png` | Raster symbol, transparent background |
| `png/app/favicon.ico` | 16, 32 and 48 px in one file |
| `png/app/favicon-16.png`, `-32.png`, `-48.png` | Individual favicon sizes |
| `png/app/apple-touch-icon.png` | 180 × 180, full-bleed square (iOS rounds the corners itself) |
| `png/app/icon-192.png`, `icon-512.png`, `icon-1024.png` | Web app manifest icons, rounded tile |
| `png/app/icon-maskable-512.png` | Manifest icon with `"purpose": "maskable"` (logo inside the 80% safe zone) |
| `png/og-image.png` | 1200 × 630 social preview (GitHub repo, link previews) |
| `png/*-original-exact-on-dark.png` | The original pixels with the background removed. Only for dark backgrounds; use the SVGs elsewhere |

## Next.js App Router

| Copy | To |
|---|---|
| `png/app/favicon.ico` | `app/favicon.ico` |
| `svg/favicon.svg` | `app/icon.svg` |
| `png/app/apple-touch-icon.png` | `app/apple-icon.png` |
| `png/og-image.png` | `app/opengraph-image.png` |
| `png/app/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | `public/icons/`, referenced from `app/manifest.ts` |
| `svg/circletake-symbol-on-dark.svg` | `public/brand/`, used in the top bar |

## Rules

- Use the `on-dark` files on dark backgrounds and `on-light` files on light ones. Don't recolour the orange circle.
- Keep clear space around the logo of at least the height of the "0".
- Below 24 px, use the favicon instead of the symbol: the brush texture and two numerals blur at small sizes (at 16 px the "01" is barely legible).
- Show "Powered by Runway" separately from the logo, never inside it, and never use Runway's name or marks in the CircleTake logo.
