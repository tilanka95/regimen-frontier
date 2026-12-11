// Copy the canonical engine and worked example from app/ into the skill, so the browser tool and the skill run identical code.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dst = path.join(root, 'skills', 'regimen-frontier', 'scripts');
for (const f of ['engine.js', 'data.js', 'global.js']) fs.copyFileSync(path.join(root, 'app', f), path.join(dst, f));
fs.copyFileSync(path.join(root, 'docs', 'METHODS.md'), path.join(root, 'skills', 'regimen-frontier', 'references', 'methods.md'));
console.log('skill synced');
