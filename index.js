'use strict';

const path = require('path');
const { ipcRenderer } = require('electron');

// spell-check runs in the editor renderer. electron.remote is gone.
// Chevron main implements atom-app-get-path-sync (same names as app.getPath).
const app = {
  getPath(name) {
    return ipcRenderer.sendSync('atom-app-get-path-sync', name);
  }
};

/**
 * Absolute path from a spec: absolute, `~`, or a pseudo-drive
 * (`home:`, `config:`, `desktop:`, `documents:`, `downloads:`, `application:`).
 */
exports.getPath = function getPath(spec) {
  if (!spec || spec[0] === '/' || spec[0] === '\\') {
    return spec;
  }

  const match = spec.match(/^(~|[\w-]+:)?\/*(.*)$/);
  if (!match) {
    return path.join(process.cwd(), spec);
  }

  const normalized = match[1].toLowerCase().replace(/[:-]/g, '');
  let root;
  switch (normalized) {
    case 'application':
      root = app.getPath('exe');
      break;
    case 'home':
    case '~':
      root = app.getPath('home');
      break;
    case 'config':
      root = app.getPath('userData');
      break;
    case 'desktop':
      root = app.getPath('desktop');
      break;
    case 'documents':
      root = app.getPath('documents');
      break;
    case 'downloads':
      root = app.getPath('downloads');
      break;
    case 'project':
      throw new Error(
        'Cannot use `project:` paths with global path specifications'
      );
  }

  return root ? path.join(root, match[2]) : spec;
};
