# How to publish Theme Flash

Time to do: about 30 minutes. Google review: usually 1 to 3 days.

## 1. Make the upload file

```sh
npm run package
```

This makes `theme-flash.zip`. The zip has the contents of `src/` (`manifest.json` is at the top level of the zip).

## 2. Register as a Chrome Web Store developer (one time)

1. Go to the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).
2. Sign in with the Google account that will own the extension.
3. Pay the one-time registration fee (US $5).
4. Verify your contact email address.

Reference: [Register your developer account](https://developer.chrome.com/docs/webstore/register).

## 3. Upload the extension

1. In the dashboard, click **New item**.
2. Upload `theme-flash.zip`.

Reference: [Publish in the Chrome Web Store](https://developer.chrome.com/docs/webstore/publish).

## 4. Fill in the store listing

**Store listing** tab:

- **Description**: "Stops the white flash when a page loads. In dark mode the loading screen is a soft dark gray. In light mode it is a soft off-white. It follows your system or Chrome theme automatically, so you do not have to turn it on and off."
- **Category**: Tools.
- **Icon**: `src/icons/icon128.png`.
- **Screenshot**: at least one, 1280x800 or 640x400. A screenshot of a page in dark mode is sufficient.

**Privacy** tab:

- **Single purpose**: "Shows a dark gray or off-white overlay while a page loads, to match the user's color scheme and prevent a bright flash."
- **Permission justification** for the content script on all sites: "The overlay must run on every page the user opens, at the start of page load, to prevent the flash."
- **Remote code**: No.
- **Data usage**: Check none of the boxes. Certify that you do not collect or use data.
- **Privacy policy URL**: Use the link to `PRIVACY.md` in this repository.

**Distribution** tab: select **Public** (anyone can find it) or **Unlisted** (only people with the link).

## 5. Submit for review

Click **Submit for review**. Google sends an email when the review is complete. Extensions that run on all sites can take longer to review.

## 6. Publish an update

1. Increase `version` in `src/manifest.json` (for example `1.0.0` to `1.0.1`).
2. Run `npm run package`.
3. In the dashboard, open the item > **Package** > **Upload new package**.
4. Submit for review again.
