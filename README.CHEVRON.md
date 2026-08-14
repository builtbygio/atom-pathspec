# atom-pathspec (Chevron)

**Required export:** `getPath(spec)` for spell-check.

Must use `ipcRenderer.sendSync('atom-app-get-path-sync', name)` — not
`electron.remote.app`. Only used from the editor renderer.
