const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 800,
    frame: false,          // ???
    transparent: true,     // ????
    alwaysOnTop: true,     // ??????
    resizable: true,       // ?????
    icon: __dirname + '/icon.ico',  // ????
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  win.loadFile('index.html');

  // ????????
  win.setIgnoreMouseEvents(true, { forward: true });

  // ????
  win.center();
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
