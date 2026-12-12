const { app, BrowserWindow } = require('electron');
const path = require('node:path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    useContentSize: true,
    resizable: true,
    autoHideMenuBar: true,
    title: '分水汴',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));

  if (process.env.ELECTRON_SMOKE_TEST === '1') {
    win.webContents.on('did-fail-load', (_e, code, desc) => {
      console.error('ELECTRON_LOAD_FAILED:', code, desc);
      process.exit(1);
    });
    win.webContents.once('did-finish-load', async () => {
      const title = win.getTitle();
      const [w, h] = win.getContentSize();
      const hasStage = await win.webContents.executeJavaScript(
        'Boolean(document.querySelector("#stage .home-root"))'
      );
      console.log(`ELECTRON_SMOKE_OK title="${title}" size=${w}x${h} hasHome=${hasStage}`);
      app.quit();
    });
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
