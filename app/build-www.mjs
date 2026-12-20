// Переносит собранный Vite-бандл (dist/) в папку app/www для сборки приложений iOS и Android через Capacitor.
// Запуск из корня проекта: npm run build:mobile && cd app && npx cap sync
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const WWW = fileURLToPath(new URL('./www', import.meta.url));
const DOCS = fileURLToPath(new URL('../docs', import.meta.url));

if (!existsSync(join(DIST, 'index.html'))) {
  throw new Error('Папка dist/ не найдена. Сначала выполните npm run build в корне проекта.');
}

for (const target of [WWW, DOCS]) {
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  cpSync(DIST, target, { recursive: true });
}
console.log('app/www (Capacitor) и docs/ (GitHub Pages) обновлены из dist/.');
