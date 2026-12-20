# Arabic Room — сборка мобильных приложений для iOS (App Store) и Android (Google Play)

Мобильное приложение упаковывает модульный веб-клиент Arabic Room (`dist/` → `app/www`) в нативную оболочку **Capacitor 9**.

- **Bundle ID / Application ID**: `ru.darulmaarif.arabicroom` *(отдельный идентификатор — устанавливается рядом со старым приложением, не заменяя его)*
- **Название**: `Arabic Room`
- **Издатель**: Даруль Маариф

## 1. Обновление и синхронизация сборки

Из корня проекта `arabic-room`:

```bash
npm run build:mobile
```

Эта команда автоматически компилирует TypeScript + Vite (`dist/`) и синхронизирует ассеты и `capacitor.config.json` сразу в:
- `docs/` (веб-версия GitHub Pages)
- `app/www/`
- `app/ios/App/App/public/` (Xcode)
- `app/android/app/src/main/assets/public/` (Android Studio)

Если вы добавляли новые нативные плагины в `app/package.json`, дополнительно выполните:
```bash
cd app && npm install && npx cap sync
```

## 2. Сборка iOS (App Store)

1. Откройте проект в Xcode: `cd app && npx cap open ios` (или откройте `app/ios/App/App.xcodeproj`).
2. В разделе **Signing & Capabilities** укажите вашу команду разработчика Apple (`Team`), Bundle Identifier уже настроен: `ru.darulmaarif.arabicroom`.
3. Подключите iPhone для теста (▶︎) или выберите **Any iOS Device (arm64)** → **Product → Archive → Distribute App → App Store Connect**.

## 3. Сборка Android (Google Play)

1. Откройте проект в Android Studio: `cd app && npx cap open android` (или папку `app/android`).
2. При необходимости push-уведомлений через Firebase положите новый `google-services.json` для пакета `ru.darulmaarif.arabicroom` в `app/android/app/`.
3. Для релиза: **Build → Generate Signed App Bundle / APK → Android App Bundle (`.aab`)**.

## 4. Данные для модерации App Store и Google Play

- **Политика конфиденциальности**: `https://ramis08080-collab.github.io/-arabic-room/privacy.html` (или на вашем основном домене `/privacy.html`)
- **Удаление аккаунта (Apple Guideline 5.1.1(v) & Google Play Data Safety)**: доступно прямо внутри приложения: значок **⚙︎ (Настройки)** → **«Удалить аккаунт»**.
- **Категория**: Образование (Education), без рекламы и стороннего трекинга.
