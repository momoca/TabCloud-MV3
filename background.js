chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (sender.id !== chrome.runtime.id || request.type !== 'restoreWindow') {
    return;
  }

  restoreWindow(request).then(
    result => sendResponse(result),
    error => sendResponse({error: error.message})
  );
  return true;
});

async function restoreWindow({tabs, openIn, windowId}) {
  if (!Array.isArray(tabs) || tabs.length === 0) {
    return {opened: 0, skipped: 0};
  }

  let starterTabId;
  if (openIn !== 'tab') {
    const newWindow = await chrome.windows.create({url: 'about:blank'});
    windowId = newWindow.id;
    starterTabId = newWindow.tabs?.[0]?.id;
  }

  let opened = 0;
  for (const tab of tabs) {
    try {
      await chrome.tabs.create({
        windowId,
        url: tab.url,
        pinned: Boolean(tab.pinned),
        active: false
      });
      opened += 1;
    } catch {
      // Edge can refuse to open restricted internal pages.
    }
  }

  if (starterTabId !== undefined) {
    if (opened > 0) {
      await chrome.tabs.remove(starterTabId);
    } else {
      await chrome.windows.remove(windowId);
    }
  }
  return {opened, skipped: tabs.length - opened};
}
