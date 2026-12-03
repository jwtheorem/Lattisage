<p align="center">
  <img src="branding/Lattisage_icon.png" alt="Lattisage logo" width="120">
</p>

<h1 align="center">Lattisage</h1>

<p align="center">
  A <a href="https://www.bookstackapp.com/">BookStack</a> theme where knowledge connects amid calm greenery
</p>

<p align="center">
  <a href="README.md">한국어</a> | <b>English</b>
</p>

---

Lattisage is a custom theme for BookStack. It has been tested on BookStack v26.09.3.

The theme follows one principle: **keep decoration in the margins, and never let it get in the way of reading.**

## Screenshots

| Light mode | Dark mode |
|:---:|:---:|
| ![Home, light mode](docs/screenshots/home-light.webp) | ![Home, dark mode](docs/screenshots/home-dark.webp) |
| ![Books, light mode](docs/screenshots/books-light.webp) | ![Books, dark mode](docs/screenshots/books-dark.webp) |
| ![Page, light mode](docs/screenshots/page-light.webp) | ![Page, dark mode](docs/screenshots/page-dark.webp) |

## Design Overview

The name combines **Lattice** and **Sage**. Sage means both a wise person and the herb, and the theme's sage-green accent comes from it as well. Together they express scattered knowledge joining up into a lattice of wisdom.

- **Calm greenery**
  - The accent color is a muted sage green. It quietly marks links, selected items, and hover and focus states.
  - Instead of cold white or black, the background uses Warm Paper and Warm Charcoal tones, so pages stay comfortable to read for long periods.
  - In light mode, sage and sand-colored light glows softly from the corners, like sunlight filtering through trees. It stays still so that it remains calm.
- **Connected knowledge**
  - The dark-mode "Quiet Constellation" shows scattered dots that join with lines as they come close. It reflects how a wiki becomes one body of knowledge as pages link to each other.
  - The dots drift very slowly and move gently aside when the mouse comes near.
- **Soft, tidy screens**
  - Cards and lists are organized with rounded corners and thin borders.
  - Hover and selected states use a pale sage background instead of strong colors.
  - The header is translucent, so content scrolling beneath it shows through softly.

### Fonts

All fonts are self-hosted on the server (no CDN).

| Use | Font | Why |
|---|---|---|
| Body and headings | Pretendard Variable | Korean and Latin letters sit together evenly, and the weight can be adjusted freely. |
| Code | JetBrains Mono | A coding font that keeps look-alike characters (`0` and `O`, `1` and `l`) easy to tell apart. |
| Korean in code | D2Coding | Covers the Korean characters that JetBrains Mono lacks, so Korean comments in code also appear cleanly in a coding font. |

## Features

- **Lightweight backgrounds.**
  - The light-mode glow is drawn with CSS only.
  - The dark-mode constellation is drawn on a canvas only 30 times per second, and pauses while the tab is hidden.
  - With the operating system's "reduce motion" setting, the constellation shows a single still frame.
  - The constellation is not drawn on the admin settings screens.
- **Refined screens throughout.** This includes the header, home, shelf/book/chapter lists and grid cards, page content (headings, code, quotes, callouts, tables), sidebars, search, forms, the Markdown and WYSIWYG editors, and the sort screen.
- BookStack's own responsive layout is kept as is.

## Installation

1. Place this repository under your BookStack installation's `themes/` directory, named `Lattisage`.
   ```
   themes/
   └── Lattisage/
       ├── layouts/parts/custom-head.blade.php
       └── public/
           ├── css/theme.css
           ├── js/theme.js
           └── fonts/
   ```
   The `branding/` and `docs/` folders may be kept or removed. The theme does not use them.
2. Add or update the following setting in BookStack's `.env` file.
   ```
   APP_THEME=Lattisage
   ```
3. Clear your browser cache and reload the site.
4. Match the colors and logo to the theme in the admin settings. The values are listed under [Admin Settings](#admin-settings) below.

> **About the folder name**
> BookStack serves a theme's `public/` folder at `/theme/<theme name>/`. Because `custom-head.blade.php` loads the CSS, JS and fonts from that address, the folder name must match `Lattisage` exactly, including letter case.
> If you rename it, please also update the five addresses in `custom-head.blade.php`.

## Admin Settings

All of the items below are on the Customization screen of the admin Settings.

### Colors

The theme's stylesheet sets the on-screen colors, but we recommend entering the same values in BookStack's settings as well. The color swatches on the settings screen will then match the actual screens, and similar colors will remain even if the theme is turned off later.

The color settings are split into **Light** and **Dark** tabs. Please enter the values below in each tab.

| Setting | Light | Dark |
|---|---|---|
| Primary Color | `#2F6F5E` | `#5FA88E` |
| Default Link Color | `#2F6F5E` | `#5FA88E` |
| Shelf Color | `#7A5C58` | `#B48A84` |
| Book Color | `#3D6B5E` | `#6EA896` |
| Chapter Color | `#8C6D46` | `#C4A276` |
| Page Color | `#4A6A7C` | `#7DA3B8` |
| Page Draft Color | `#7B678A` | `#A993BA` |

The primary and default link colors are the theme's sage-green accent. Dark mode uses a slightly brighter value so it stays readable on a dark background. The shelf, book, chapter and page colors are muted earth and mineral tones that stay distinct without standing out.

### Logo and Icon (optional)

The logo and icon are not applied automatically by the theme. To match the screenshots, please change the following.

| Setting | Value |
|---|---|
| Application Logo | Upload `branding/Lattisage_logo.png` |
| Application Icon | Upload `branding/Lattisage_icon.png` |

## Files

| Path | Description |
|---|---|
| `layouts/parts/custom-head.blade.php` | Replaces BookStack's `<head>` extension point. Loads the fonts, `theme.css` and `theme.js`. |
| `public/css/theme.css` | The main stylesheet. Please see the contents list and the Conventions at the top. |
| `public/js/theme.js` | The dark-mode "Quiet Constellation" background. The site works normally even if JavaScript does not run. |
| `public/fonts/` | Pretendard Variable, JetBrains Mono and D2Coding font files with their licenses. |
| `branding/` | The logo (`Lattisage_logo.png`) and icon (`Lattisage_icon.png`). Upload them yourself in the admin settings. |
| `docs/screenshots/` | The screenshots used in this README. |

## Customization

- **Colors:** change the tokens in `:root` (light) and `html.dark-mode` (dark) in section 1 of `theme.css`. If you change the primary color or the shelf, book, chapter or page colors, please update the colors in [Admin Settings](#admin-settings) to match.
- **Dark-mode background**
  - Number of dots, speed, link distance and mouse reaction: adjust `CFG` near the top of `theme.js`.
  - Color and opacity: adjust the `--stars-*` tokens in `theme.css`.
  - To turn it off: delete the whole constellation block in `theme.js`.

## Notes

- **The admin "Custom HTML Head Content" setting is not output.**
  - This theme's `custom-head.blade.php` intentionally leaves out the original `forWeb()` call. As a result, HTML/CSS/JS entered in the admin settings and the `head/` content of modules do not appear on pages.
  - If you need this feature, please add the call back by referring to BookStack's original `layouts/parts/custom-head.blade.php`. Anything already saved in that setting will then apply to the site as is, so please review it first.
- **Tested with:** BookStack v26.09.3 and Chrome (desktop, and screen widths of 360px and up). Some screens may look different on other BookStack versions or other browsers.
- **`html.dark-mode ...` selectors in `theme.css`:** some rules repeat the same selector with `html.dark-mode` so that they win over BookStack's own dark-mode rules. Those lines carry a `Dark copy` comment explaining why; please check it before removing one.

## License

- **Theme code** (`theme.css`, `theme.js`, `custom-head.blade.php`, etc.) and the **logo and icon** (`branding/`): free to use, modify and distribute under the [MIT License](LICENSE).
- **Fonts** follow their own licenses; all three are under the [SIL Open Font License 1.1](https://openfontlicense.org).

| Font | Copyright | License file |
|---|---|---|
| [Pretendard](https://github.com/orioncactus/pretendard) | Kil Hyung-jin and others | `public/fonts/pretendard/LICENSE` |
| [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) | The JetBrains Mono Project Authors | `public/fonts/jetbrains-mono/OFL.txt` |
| [D2Coding](https://github.com/naver/d2-coding-font) | NAVER Corporation | `public/fonts/d2coding/LICENSE.md` |

BookStack is an MIT-licensed project by Dan Brown and contributors. This theme is not affiliated with the official BookStack project.
