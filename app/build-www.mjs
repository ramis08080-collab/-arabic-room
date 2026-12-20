// Переносит собранный Vite-бандл (dist/) в папку app/www для сборки приложений iOS и Android через Capacitor.
// Запуск из корня проекта: npm run build:mobile && cd app && npx cap sync
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const WWW = fileURLToPath(new URL('./www', import.meta.url));

if (!existsSync(join(DIST, 'index.html'))) {
  throw new Error('Папка dist/ не найдена. Сначала выполните npm run build в корне проекта.');
}

rmSync(WWW, { recursive: true, force: true });
mkdirSync(WWW, { recursive: true });
cpSync(DIST, WWW, { recursive: true });
console.log('app/www обновлена из dist/ для Capacitor (iOS / Android).');
