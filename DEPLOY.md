# Инструкция по деплою на Netlify

Проект готов к деплою. Есть два способа:

## Способ 1: Drag & Drop (самый простой)

1. Перейдите на https://app.netlify.com/drop
2. Перетащите папку `dist` в окно браузера
3. Дождитесь завершения деплоя
4. Получите ссылку на ваше приложение

## Способ 2: Через Netlify CLI

1. Установите Netlify CLI (если еще не установлен):
   ```bash
   npm install -g netlify-cli
   ```

2. Войдите в Netlify:
   ```bash
   netlify login
   ```

3. Задеплойте проект:
   ```bash
   netlify deploy --prod --dir=dist
   ```

## Способ 3: Через Git (рекомендуется для постоянного деплоя)

1. Создайте git репозиторий:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Загрузите на GitHub/GitLab/Bitbucket

3. На https://app.netlify.com:
   - Нажмите "Add new site" → "Import an existing project"
   - Подключите ваш git репозиторий
   - Настройки сборки:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Нажмите "Deploy site"

Файл `netlify.toml` уже настроен, поэтому Netlify автоматически использует правильные настройки.

## Проверка

После деплоя проверьте:
- Приложение открывается по ссылке
- Градиент отображается на всю ширину и высоту
- RGB значения отображаются внизу
- URL синхронизация работает (попробуйте изменить цвет и скопировать URL)



