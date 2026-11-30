# Theme Flash

Theme Flash is a Chrome extension that stops the bright flash when a page loads.

![Less flash. More flow. Theme Flash covers the page in a color that matches your mode while it loads.](assets/theme-flash-marketing.png)

- If your system (or Chrome) uses **dark mode**, the loading screen is **dark gray** (`#1e1e1e`).
- If your system (or Chrome) uses **light mode**, the loading screen is **off-white** (`#f5f5f5`).

You do not have to turn the extension on and off when you change modes.

It works the same as [Dark Flash](https://chromewebstore.google.com/detail/dark-flash/kjobelmcggilfeokopfaiomkmafbeifc). The only change is that it reads the `prefers-color-scheme` media query to select the color.

## How it works

1. Chrome runs `src/content.js` on each page at `document_start`. This is before the page draws.
2. The script puts a full-screen overlay on the page. The overlay is dark gray (`#1e1e1e`) in dark mode and off-white (`#f5f5f5`) in light mode. These soft colors are less harsh than pure black or pure white.
3. When the page sends `DOMContentLoaded` or `load`, the overlay fades out in 0.3 seconds and is removed.

Chrome's appearance setting controls the mode. Go to `chrome://settings/appearance` > **Mode**. If you set it to **Device**, Chrome follows your laptop's light or dark mode.

## Install it locally (for testing)

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the `src` folder.

## Run the test

```sh
npm install
npx playwright install chromium
npm test
```

The test loads the real extension in Chromium, in dark mode and in light mode. It checks the overlay color and that the overlay is removed after load.

## Publish to the Chrome Web Store

See [PUBLISHING.md](PUBLISHING.md).
