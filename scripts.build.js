const fs = require('fs');
const path = require('path');

const root = __dirname;
const dist = path.join(root, 'dist');

function removeDir(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  fs.rmSync(dirPath, { recursive: true, force: true });
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);

  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
    return;
  }

  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

removeDir(dist);
fs.mkdirSync(dist, { recursive: true });

const include = ['server.js', 'views', 'public', '.env.example'];
for (const item of include) {
  copyRecursive(path.join(root, item), path.join(dist, item));
}

console.log('Build complete. Output folder: dist');
console.log('Entry file: dist/server.js');
