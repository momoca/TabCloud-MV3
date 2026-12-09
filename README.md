# TabCloud Community Local

An independent Manifest V3 community edition based on [TabCloud by Connor Dunn](https://github.com/Connorhd/TabCloud). Save a named window and reopen its tabs in the current window or a new one. Sessions are stored in the current Edge profile. This release has no cloud sync or automatic import from the original TabCloud service. Edge internal and other unsupported URLs are skipped during restore.

## Install locally

In `edge://extensions`, enable Developer mode, choose Load unpacked, and select the repository folder containing `manifest.json`.

## Package for Edge Add-ons

Run `powershell -NoProfile -File .\package.ps1` from the repository root. Upload the resulting ZIP in `dist` using **Microsoft Edge → Create new extension** in [Partner Center](https://partner.microsoft.com/dashboard/microsoftedge/overview). The package has `manifest.json` at its root. Enter availability, the Productivity category, privacy disclosures, the listing, and testing notes. Use `store-logo.png` for the listing and the public [privacy policy](https://github.com/momoca/TabCloud-MV3/blob/main/PRIVACY.md). See the [Microsoft submission guide](https://learn.microsoft.com/en-us/microsoft-edge/extensions/publish/publish-extension).

The single purpose is saving and restoring browser window sessions on this device. The `tabs` permission reads the selected window's URLs and labels the window picker. The `storage` permission stores named sessions in the current Edge profile. No remote code or publisher data collection is used. Saved URLs stay in local extension storage.

Suggested English listing description:

> Save a browser window as a named session, then restore its tabs in your current window or a new window. TabCloud Community Local keeps saved sessions in your Edge profile and requires no account. It preserves pinned tabs and shows how many tabs were opened or skipped. This independent community edition is based on Connor Dunn's TabCloud and does not connect to the original cloud service.

Certification notes: Open two websites in a normal window and pin one tab. Open the extension, choose that window, type a session name and click Save window. Click New window to restore both websites and check the pinned tab. Then repeat with This window and delete the saved session. No sign-in or test account is needed.

[License](LICENSE) · [Privacy policy](PRIVACY.md)
