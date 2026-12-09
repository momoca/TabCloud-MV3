chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (sender.id !== chrome.runtime.id || message.type !== 'restore') return;
  restore(message).then(respond, error => respond({error: error.message}));
  return true;
});

function canRestore(url) {
  try {
    return ['https:', 'http:', 'file:'].includes(new URL(url).protocol);
  } catch {
    return false;
  }
}

async function restore({tabs, newWindow, windowId}) {
  const eligible = tabs.filter(tab => canRestore(tab.url));
  let placeholder;
  if (newWindow && eligible.length) {
    const window = await chrome.windows.create({url: 'about:blank'});
    windowId = window.id;
    placeholder = window.tabs?.[0]?.id;
  }
  let opened = 0;
  for (const tab of eligible) {
    try {
      await chrome.tabs.create({windowId, url: tab.url, pinned: Boolean(tab.pinned), active: opened === 0});
      opened++;
    } catch {
      // Some URLs are blocked by the browser or by local access settings.
    }
  }
  if (placeholder !== undefined) {
    if (opened) await chrome.tabs.remove(placeholder);
    else await chrome.windows.remove(windowId);
  }
  return {opened, skipped: tabs.length - opened};
}
