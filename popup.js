const form = document.querySelector('#save');
const windowPicker = document.querySelector('#window');
const sessionName = document.querySelector('#name');
const list = document.querySelector('#sessions');
const status = document.querySelector('#status');
const prefix = 'session:';

function action(label, run) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', () => perform(button, run));
  return button;
}

async function perform(button, run) {
  button.disabled = true;
  try {
    await run();
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
}

async function render() {
  const stored = await chrome.storage.local.get(null);
  const sessions = Object.entries(stored)
    .filter(([key]) => key.startsWith(prefix))
    .sort(([, a], [, b]) => b.createdAt - a.createdAt);
  list.replaceChildren();
  if (!sessions.length) {
    const row = document.createElement('li');
    row.textContent = 'No saved sessions yet.';
    list.append(row);
    return;
  }
  for (const [key, session] of sessions) {
    const row = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = session.name;
    const details = document.createElement('small');
    details.textContent = session.tabs.length + ' tabs';
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(action('New window', () => restore(session, true)),
      action('This window', () => restore(session, false)),
      action('Delete', async () => {
        if (!confirm('Delete this saved session?')) return;
        await chrome.storage.local.remove(key);
        await render();
        status.textContent = 'Session deleted.';
      }));
    row.append(title, details, actions);
    list.append(row);
  }
}

async function restore(session, newWindow) {
  const current = await chrome.windows.getCurrent();
  const result = await chrome.runtime.sendMessage({
    type: 'restore', tabs: session.tabs, windowId: current.id, newWindow
  });
  if (result.error) throw new Error(result.error);
  status.textContent = 'Opened ' + result.opened + ' tabs. Skipped ' + result.skipped + '.';
}

form.addEventListener('submit', event => {
  event.preventDefault();
  perform(form.querySelector('button'), async () => {
    const tabs = await chrome.tabs.query({windowId: Number(windowPicker.value)});
    if (!tabs.length) throw new Error('Choose an open window with tabs.');
    const createdAt = Date.now();
    await chrome.storage.local.set({
      [prefix + crypto.randomUUID()]: {
        name: sessionName.value.trim() || new Date(createdAt).toLocaleString(),
        createdAt,
        tabs: tabs.map(({url, pendingUrl, pinned}) => ({url: pendingUrl || url || '', pinned}))
      }
    });
    sessionName.value = '';
    await render();
    status.textContent = 'Window saved on this device.';
  });
});

async function start() {
  const current = await chrome.windows.getCurrent();
  const windows = await chrome.windows.getAll({populate: true, windowTypes: ['normal']});
  for (const [index, window] of windows.filter(window => !window.incognito).entries()) {
    const label = window.tabs.find(tab => tab.active)?.title || ('Window ' + (index + 1));
    windowPicker.add(new Option(label + ' (' + window.tabs.length + ' tabs)', window.id,
      false, window.id === current.id));
  }
  form.querySelector('button').disabled = !windowPicker.options.length;
  await render();
}

start().catch(error => { status.textContent = error.message; });
