# atom-pathspec (Chevron fork)

Fork of `atom-pathspec@0.0.0`. `electron.remote.app.getPath` is replaced
with `ipcRenderer.sendSync('atom-app-get-path-sync')` so spell-check path
specs work without Electron remote.
