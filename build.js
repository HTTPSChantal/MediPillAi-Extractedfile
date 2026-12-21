import fs from 'node:fs';
import path from 'node:path';

const outDir = 'dist';

// Ensure dist directory exists
fs.mkdirSync(outDir, { recursive: true });

// Copy index.html to dist/
fs.copyFileSync('index.html', path.join(outDir, 'index.html'));

// Copy assets directory if it exists
if (fs.existsSync('assets')) {
  fs.cpSync('assets', path.join(outDir, 'assets'), { recursive: true });
}

console.log('Build completed successfully: assets and index.html copied to dist/');
