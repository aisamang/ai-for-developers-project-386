# Календарь звонков


[![hexlet-check](https://github.com/aisamang/ai-for-developers-project-386/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/aisamang/ai-for-developers-project-386/actions)

Разработайте совместно с ИИ сервис для бронирования календаря

Учебный проект Хекслета: https://ru.hexlet.io/programs/ai-for-developers
Как это должно работать: https://files.hexlet.app/a/2ipc5m

## Стек

- Backend: Java 21, Spring Boot, Gradle (`backend/`)
- Frontend: TypeScript, Vite, React, Mantine (`frontend/`)
- Контракт API: TypeSpec → OpenAPI → клиентский SDK (`typespec/`)
- Окружение и задачи: [mise](https://mise.jdx.dev/), git-хуки: hk

## Установка

```bash
git clone https://github.com/aisamang/ai-for-developers-project-386.git
cd ai-for-developers-project-386
mise install       # Java, Node, pnpm, hk, pitchfork нужных версий
mise run install   # зависимости и git-хуки
```

## Использование

```bash
mise daemons start   # backend :8080 и frontend :5173
mise daemons stop
mise run check       # линтеры, типы и дымовые тесты (то же в CI)
```

Отдельные задачи: `mise run generate | lint | typecheck | test`.

Коммиты — по [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:` …), формат проверяет git-хук.

## Docker

Образ собирается по `Dockerfile` из корня и содержит бэкенд вместе с собранным фронтендом. Приложение стартует само и слушает порт из `PORT` (по умолчанию 8080), внешних сервисов и базы данных не требуется.

```bash
docker build -t calendar .
docker run --rm -e PORT=8080 -p 8080:8080 calendar   # http://localhost:8080
```

В образе включено `CALENDAR_SEED_EVENT_TYPES=true`: при старте создаются два Типа встреч (`short` на 15 и `long` на 30 минут). Для чистого старта задайте `-e CALENDAR_SEED_EVENT_TYPES=false`, Владелец тогда создаёт Типы на странице `/admin/event-types`.

## Деплой на Render и MCP

Сервис публикуется на [Render](https://render.com/) из Docker-образа, который Render собирает по `Dockerfile` из этого репозитория (тип Web Service, окружение Docker, бесплатный тариф). Агент разворачивает его через MCP-сервер Render; проектная конфигурация лежит в `.mcp.json` и не содержит секретов.

Подключение:

1. Создайте API-ключ в Render: Account Settings → API Keys.
2. Передайте его через переменную окружения, в файлы и Git ключ не записывайте:
   ```bash
   export RENDER_API_KEY=...        # в shell, из которого запускается агент
   ```
3. Запустите Claude Code в корне репозитория и одобрите проектный MCP-сервер `render` (`/mcp` показывает его статус).
4. Подключите GitHub-аккаунт к Render (репозиторий должен быть доступен Render) и попросите агента создать Web Service из репозитория с окружением Docker. Порт Render передаёт сам через `PORT`.
5. Выберите workspace командой агенту «Set my Render workspace to ...» и проверьте выкат запросом к главной странице.

Ограничение MCP-сервера Render: сервисы из готового образа (image-backed) он не создаёт, поэтому используется сборка из репозитория по `Dockerfile`.

## Ограничение хранения данных

Типы встреч и Записи хранятся в памяти процесса ([ADR 0001](docs/adr/0001-in-memory-storage.md)). **При перезапуске контейнера данные сбрасываются.** На бесплатном тарифе Render сервис засыпает после 15 минут без запросов и после пробуждения стартует с пустой базой (Типы `short` и `long` создаются заново при старте). Первый запрос после паузы отвечает дольше обычного.

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
