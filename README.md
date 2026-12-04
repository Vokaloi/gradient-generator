# Генератор градиентов — учебный проект

React + Vite. Задание: сгенерировать для проекта тесты и workflow
GitHub Actions, запушить и добиться зелёной сборки (эталон — в
`src/App.test.jsx` и `.github/workflows/ci.yml`).

## Установка

Нужен только **Node.js** (версия 20.19+, лучше 22 или 24): https://nodejs.org

```bash
# 1. Склонировать репозиторий
git clone https://github.com/<user>/<repo>.git
cd <repo>

# 2. Установить зависимости
npm install
```

Отдельно устанавливать React **не нужно** — команда `npm install`
ставит всё, что перечислено в `package.json`: react, react-dom,
vite, vitest и остальное.

## Команды

```bash
npm run dev     # запустить сайт локально → http://localhost:5173
npm test        # прогнать тесты (один раз)
npm run build   # production-сборка в папку dist/
```

## Задание коротко

1. `npm install`, `npm run dev` — убедитесь, что сайт открывается.
2. Сгенерируйте с ИИ свои тесты (Vitest + Testing Library, минимум 3 шт.)
   и workflow `.github/workflows/ci.yml` (Node 24: `npm ci` → `npm test` → `npm run build`).
3. Запушьте в свой репозиторий и проверьте вкладку **Actions** на GitHub —
   job должен стать зелёным.
