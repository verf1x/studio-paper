# Studio Paper

A warm Obsidian theme for technical notes. Terracotta tabs mark the active page, rounded panels separate the file tree from your writing, and code blocks stay dark in both modes. Choose ivory, warm graphite or a pure black OLED background.

[Download both presets](https://github.com/verf1x/studio-paper/releases/latest/download/Studio-Themes.zip) · [Русская инструкция](#установка)

![Studio Paper in graphite](./screenshots/graphite.png)

| [Studio Paper](https://github.com/verf1x/studio-paper/releases/latest/download/Studio-Paper.zip) · ivory and graphite | [Studio OLED](https://github.com/verf1x/studio-paper/releases/latest/download/Studio-OLED.zip) · ivory and pure black |
| --- | --- |
| ![Ivory](./screenshots/paper.png) | ![OLED](./screenshots/oled.png) |

Each heading has one copper stroke per level, from H1 to H6. Folder guides align with the parent arrow, and fenced code keeps its left accent in both Reading view and Live Preview.

## Install

1. Download a preset. Extract its folder into your vault’s hidden `.obsidian/themes/` directory.
2. Check the path, for example `.obsidian/themes/Studio Paper/theme.css` with `manifest.json` beside it.
3. Select the theme under **Settings → Appearance → Themes**. Choose the dark color scheme for graphite or OLED.

Both presets work offline without plugins. Studio Paper also offers an optional **Pure black in dark mode** switch through [Style Settings](https://github.com/mgmeyers/obsidian-style-settings). On phones, titles and tables use tighter spacing and file rows have larger touch targets.

## Установка

Распакуй [обе темы](https://github.com/verf1x/studio-paper/releases/latest/download/Studio-Themes.zip) в папку `.obsidian/themes/` своего хранилища. Открой **Настройки → Оформление** и выбери **Studio Paper** или **Studio OLED**. В светлом режиме обе темы используют бумажный фон. В тёмном режиме у первой фон графитовый, у второй чёрный.

## Development

Run `node build.mjs` with Node.js 18+ to regenerate the root theme and both folders in `dist/`. The CSS uses local fonts and inline SVG. No network requests are required.

Independent community project. See [LICENSE](./LICENSE) for usage terms.

