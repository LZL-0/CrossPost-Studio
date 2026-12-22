'use strict';
/**
 * Electron main process.
 * Boots the local API server as a child process, then loads the UI.
 * Also provides a native authorization window (the same idea as the original
 * 授权助手: log in once inside an embedded browser, capture the cookie jar).
 */
const { app, BrowserWindow, ipcMain, shell, session } = require('electron');
const path = require('path');
const { fork } = require('child_process');

let mainWindow = null;
let serverProc = null;
let serverUrl = 'http://127.0.0.1:8787';

function startServer() {
  return new Promise((resolve, reject) => {
    serverProc = fork(path.join(__dirname, '..', 'server', 'index.js'), [], {
      env: Object.assign({}, process.env, { PORT: process.env.PORT || '8787', ELECTRON_RUN_AS_NODE: '1' }),
      stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
    });
    serverProc.stdout.on('data', (d) => console.log('[server]', d.toString().trim()));
    serverProc.stderr.on('data', (d) => console.error('[server]', d.toString().trim()));
    const timer = setTimeout(() => resolve(), 8000);
    serverProc.on('message', (m) => {
      if (m && m.type === 'ready') {
        clearTimeout(timer);
        serverUrl = m.url;
        resolve();
      }
    });
    serverProc.on('exit', (code) => {
      if (code && code !== 0) reject(new Error('server exited with code ' + code));
    });
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1320,
    height: 880,
    minWidth: 980,
    minHeight: 680,
    backgroundColor: '#0e1014',
    autoHideMenuBar: true,
    title: 'CrossPost Studio',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  mainWindow.loadURL(serverUrl);
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

/** Embedded login window with cookie capture. */
ipcMain.handle('auth:open', async (event, { platformId, loginUrl, detect, timeoutMs }) => {
  const partition = `persist:auth-${platformId}`;
  const ses = session.fromPartition(partition);
  const win = new BrowserWindow({
    width: 1120,
    height: 820,
    parent: mainWindow,
    modal: false,
    autoHideMenuBar: true,
    title: `授权登录 · ${platformId}`,
    webPreferences: { partition, contextIsolation: true, nodeIntegration: false },
  });
  await win.loadURL(loginUrl);

  const selector = detect && detect.selector;
  const cookieName = detect && detect.cookie;
  const deadline = Date.now() + (timeoutMs || 5 * 60 * 1000);

  return new Promise((resolve) => {
    let settled = false;
    const finish = async (ok) => {
      if (settled) return;
      settled = true;
      clearInterval(timer);
      const cookies = await ses.cookies.get({});
      const names = cookies.map((c) => c.name);
      const hit = !cookieName || names.includes(cookieName);
      const payload = { ok: ok && hit, cookies, cookieCount: cookies.length, keyCookie: cookieName || null, title: win.getTitle() };
      win.destroy();
      resolve(payload);
    };

    const timer = setInterval(async () => {
      if (win.isDestroyed() || settled) return;
      if (Date.now() > deadline) return finish(false);
      try {
        if (selector) {
          const found = await win.webContents.executeJavaScript(
            `!!document.querySelector(${JSON.stringify(selector)})`,
            true
          );
          if (found) return finish(true);
        }
      } catch {
        /* page navigating */
      }
    }, 1200);

    win.on('closed', () => {
      if (settled) return;
      settled = true;
      clearInterval(timer);
      ses.cookies.get({}).then((cookies) => resolve({ ok: false, cookies, cookieCount: cookies.length, keyCookie: cookieName || null, cancelled: true }));
    });
  });
});

app.whenReady().then(async () => {
  try {
    await startServer();
  } catch (e) {
    console.error(e);
  }
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (serverProc) serverProc.kill();
  if (process.platform !== 'darwin') app.quit();
});

app.on('before-quit', () => {
  if (serverProc) serverProc.kill();
});
