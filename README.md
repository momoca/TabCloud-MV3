# TabCloud Community

An independent Manifest V3 port of [TabCloud by Connor Dunn](https://github.com/Connorhd/TabCloud), using the classic popup and original TabCloud cloud service.

## Preview

![TabCloud popup in Microsoft Edge on Windows](docs/tabcloud-popup.webp)

## Usage

Open the popup and use the sign-in link in the saved windows section when prompted. Use Logout in the popup to open the service's sign-out page. Saved windows are retrieved from the original service for the signed-in account. This project does not operate that service. Its current sign-in and sync availability has not been verified.

To load locally, open `edge://extensions` or `chrome://extensions`, enable Developer mode, and load the unpacked project directory. Run `.\package.ps1` to create the store ZIP under `dist`.

The package requests `tabs` to read window tabs, `favicon` for tab icons, and host access to `https://chrometabcloud.appspot.com/*` for cloud sessions. Review the [privacy policy](PRIVACY.md) before using or submitting the extension.
