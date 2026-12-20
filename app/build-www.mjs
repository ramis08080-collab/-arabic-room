// Переносит собранный Vite-бандл (dist/) в docs/ (GitHub Pages), app/www и нативные папки Capacitor iOS/Android.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const WWW = fileURLToPath(new URL('./www', import.meta.url));
const DOCS = fileURLToPath(new URL('../docs', import.meta.url));
const CAP_CFG = fileURLToPath(new URL('./capacitor.config.json', import.meta.url));

const IOS_PUBLIC = fileURLToPath(new URL('./ios/App/App/public', import.meta.url));
const IOS_CFG = fileURLToPath(new URL('./ios/App/App/capacitor.config.json', import.meta.url));
const ANDROID_PUBLIC = fileURLToPath(new URL('./android/app/src/main/assets/public', import.meta.url));
const ANDROID_CFG = fileURLToPath(new URL('./android/app/src/main/assets/capacitor.config.json', import.meta.url));

if (!existsSync(join(DIST, 'index.html'))) {
  throw new Error('Папка dist/ не найдена. Сначала выполните npm run build в корне проекта.');
}

for (const target of [WWW, DOCS]) {
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  cpSync(DIST, target, { recursive: true });
}

// Синхронизируем нативные WebView-ассеты iOS и Android, сохраняя мостовые файлы Capacitor (cordova.js / cordova_plugins.js)
function syncNativePublic(publicDir, cfgDest) {
  if (!existsSync(publicDir)) return;
  const preserved = new Map();
  for (const bridgeFile of ['cordova.js', 'cordova_plugins.js', 'plugins']) {
    const p = join(publicDir, bridgeFile);
    if (existsSync(p)) {
      const tmp = join(WWW, `__cap_bridge_${bridgeFile}`);
      cpSync(p, tmp, { recursive: true });
      preserved.set(bridgeFile, tmp);
    }
  }

  rmSync(publicDir, { recursive: true, force: true });
  mkdirSync(publicDir, { recursive: true });
  cpSync(DIST, publicDir, { recursive: true });

  for (const [bridgeFile, tmp] of preserved.entries()) {
    cpSync(tmp, join(publicDir, bridgeFile), { recursive: true });
    rmSync(tmp, { recursive: true, force: true });
  }

  if (existsSync(CAP_CFG)) {
    writeFileSync(cfgDest, readFileSync(CAP_CFG, 'utf8'));
  }
}

syncNativePublic(IOS_PUBLIC, IOS_CFG);
syncNativePublic(ANDROID_PUBLIC, ANDROID_CFG);

console.log('docs/ (Web), app/www, iOS и Android (Capacitor) синхронизированы из dist/.');
