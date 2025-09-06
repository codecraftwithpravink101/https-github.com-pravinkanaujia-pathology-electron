const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

app.disableHardwareAcceleration();

let splash;
let mainWindow;

// Function to create splash screen
function createSplashScreen() {
  splash = new BrowserWindow({
    width: 800,
    height: 600,
    frame: false,
    alwaysOnTop: true,
    resizable: false,
    icon: path.join(__dirname, 'image', 'pathology.png'),
  });
  splash.loadFile(path.join(__dirname, 'index.html'));
}

// Function to create the main window
function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 700,
    frame: true,
    show: false,
    resizable: false,
    icon: path.join(__dirname, 'image', 'pathology.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      enableRemoteModule: false,
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadFile(path.join(__dirname, 'Login.html'));

  mainWindow.once('ready-to-show', () => {
    splash.close();
    mainWindow.show();
  });
}

ipcMain.on('load-home', () => {
  mainWindow.loadFile(path.join(__dirname, 'home.html'));
});

// Load other pages based on events
ipcMain.on('load-add-patient', () => {
  mainWindow.loadFile(path.join(__dirname, 'addPatient.html'));
});

ipcMain.on('load-blood-test', () => {
  mainWindow.loadFile(path.join(__dirname, 'bloodTestForm.html'));
});

app.on('ready', () => {
  createSplashScreen();
  setTimeout(() => {
    createMainWindow();
  }, 4000);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
