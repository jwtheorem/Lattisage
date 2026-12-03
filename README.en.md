# Lattisage

[한국어](README.md) | **English**

Lattisage is a custom theme for [BookStack](https://www.bookstackapp.com/). It has been tested on BookStack v26.09.3.

## Design Overview

Lattisage is built around two themes: **calm greenery** and **connected knowledge**.

- **Calm greenery**
  - The accent color is a muted sage green. It quietly marks links, selected items, and hover and focus states.
  - The background is a warm paper tone in light mode and a warm charcoal in dark mode. Warm tones are used instead of cold white or black so that the pages stay comfortable to read for long periods.
  - In light mode, soft sage and sand-colored light glows from the corners of the screen. Like sunlight filtering through trees, it stays still so that it remains calm.
- **Connected knowledge**
  - The "Quiet Constellation" background in dark mode shows scattered dots that join with lines as they come close. It reflects how a wiki grows into a body of knowledge as pages link to one another.
  - The dots drift very slowly and move gently aside when the mouse comes near. Their brightness and speed are kept low so they never get in the way of reading.
- **Soft, tidy screens**
  - Cards and lists are organized with rounded corners and thin borders.
  - Hover and selected states use a pale sage background instead of strong colors, keeping the whole screen calm.

## Features

- **Light and dark modes.** Every color comes from the design tokens (`--...` variables) in section 1 of `theme.css`.
- **Backgrounds**
  - Light mode: a soft, static glow in the corners of the screen (CSS only, no animation)
  - Dark mode: a "Quiet Constellation" of slowly drifting dots and lines that reacts to the mouse (canvas)
    - It draws at 30 frames per second and pauses while the tab is hidden.
    - With the operating system's "reduce motion" setting, it shows a single still frame.
- **Self-hosted fonts (no CDN).**
  - Body text: Pretendard Variable
  - Code: JetBrains Mono, D2Coding
- **Refined screens throughout.** This includes the header, home, shelf/book/chapter lists and grid cards, page content (headings, code, quotes, callouts, tables), sidebars, search, forms, the Markdown and WYSIWYG editors, and the sort screen.
- BookStack's own responsive layout is kept as is.

## Installation

1. Place this folder under your BookStack installation's `themes/` directory, named `Lattisage`.
   ```
   themes/
   └── Lattisage/
       ├── layouts/parts/custom-head.blade.php
       └── public/
           ├── css/theme.css
           ├── js/theme.js
           └── fonts/
   ```
2. Add or update the following setting in BookStack's `.env` file.
   ```
   APP_THEME=Lattisage
   ```
3. Clear your browser cache and reload the site.

> **About the folder name**
> BookStack serves a theme's `public/` folder at `/theme/<theme name>/`. Because `custom-head.blade.php` loads the CSS, JS and fonts from that address, the folder name must match `Lattisage` exactly, including letter case.
> If you rename it, please also update the five addresses in `custom-head.blade.php`.

## Files

| Path | Description |
|---|---|
| `layouts/parts/custom-head.blade.php` | Replaces BookStack's `<head>` extension point. Loads the fonts, `theme.css` and `theme.js`. |
| `public/css/theme.css` | The main stylesheet. Please see the contents list and the Conventions at the top. |
| `public/js/theme.js` | The dark-mode "Quiet Constellation" background. The site works normally even if JavaScript does not run. |
| `public/fonts/` | Pretendard Variable, JetBrains Mono and D2Coding font files with their licenses. |

The CSS and JS addresses include the file's last-modified time (`filemtime`), so visitors' browsers fetch the new file automatically after an edit.

## Customization

- **Colors:** change the tokens in `:root` (light) and `html.dark-mode` (dark) in section 1 of `theme.css`.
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

- **Theme code** (`theme.css`, `theme.js`, `custom-head.blade.php`, etc.): free to use, modify and distribute under the [MIT License](LICENSE).
- **Fonts** follow their own licenses; all three are under the [SIL Open Font License 1.1](https://openfontlicense.org).

| Font | Copyright | License file |
|---|---|---|
| [Pretendard](https://github.com/orioncactus/pretendard) | Kil Hyung-jin and others | `public/fonts/pretendard/LICENSE` |
| [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) | The JetBrains Mono Project Authors | `public/fonts/jetbrains-mono/OFL.txt` |
| [D2Coding](https://github.com/naver/d2-coding-font) | NAVER Corporation | `public/fonts/d2coding/LICENSE.md` |

BookStack is an MIT-licensed project by Dan Brown and contributors. This theme is not affiliated with the official BookStack project.
