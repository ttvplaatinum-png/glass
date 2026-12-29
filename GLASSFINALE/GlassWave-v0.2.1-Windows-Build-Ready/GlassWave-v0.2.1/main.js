const { app, BrowserWindow, shell, ipcMain } = require('electron');
const path = require('path');
function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 900, minHeight: 620, show: false,
    backgroundColor: '#080a12', title: 'GlassWave',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.once('ready-to-show', () => win.show());
}
ipcMain.handle('open-external', async (_event, url) => {
  try { const parsed = new URL(url); if (!['https:', 'http:'].includes(parsed.protocol)) return false; await shell.openExternal(url); return true; }
  catch { return false; }
});
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
