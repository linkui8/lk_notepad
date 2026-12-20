const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');


function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
        },
    });
    win.loadFile('index.html');
}

app.whenReady().then(() => {
    ipcMain.handle('file:open', openFile);
    ipcMain.handle('file:save', saveFile);
    createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});


async function openFile() {
    const { canceled, filePaths } = await dialog.showOpenDialog({
        filters: [{ name: 'Text', extensions: ['txt'] }],
    });
    if (canceled) return null;

    const text = await fs.readFile(filePaths[0], 'utf-8');
    return { path: filePaths[0], text };
};


async function saveFile(event, text) {
    const { canceled, filePath } = await dialog.showSaveDialog({
        defaultPath: 'note.txt',
        filters: [{ name: 'Text', extensions: ['txt'] }],
    });
    if (canceled) return null;

    await fs.writeFile(filePath, text, 'utf-8');
    return filePath;
}