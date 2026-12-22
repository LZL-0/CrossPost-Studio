'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktop', {
  isDesktop: true,
  openAuth: (options) => ipcRenderer.invoke('auth:open', options),
  platform: process.platform,
});
