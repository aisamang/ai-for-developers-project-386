# AGENTS.md

Сервис бронирования звонков (учебный проект Хекслета). Сценарий и правила: `.github/workflows/README.md`.

## Команды

Окружение — mise (версии в `mise.toml`). Установка: `mise install && mise run install`.

- `mise run check` — все проверки (линтеры, типы, дымовые тесты); то же запускает CI
- `mise run lint | typecheck | test | generate` — по отдельности
- `mise daemons start` / `stop` / `status` — backend (:8080) и frontend (:5173)

## Устройство

- `typespec/` — контракт API; `main.tsp` → `tsp-output/openapi.yaml`. Источник истины для API.
- `frontend/` — Vite + React + Mantine, тесты Vitest, линтер oxlint. SDK в `src/api` генерируется из OpenAPI (не в git, не править руками).
- `backend/` — Spring Boot + Gradle, тесты JUnit, форматирование Spotless (`./gradlew spotlessApply`). Сервер пишется вручную по контракту.
- Менять API: сначала `typespec/main.tsp`, затем `mise run generate`.

## Правила

- Коммиты — Conventional Commits (`feat:`, `fix:`, `chore:` …); git-хук `commit-msg` (hk) отклоняет остальные.
- Не редактировать и не удалять `.github/workflows/hexlet-check.yml`.
- Версии инструментов менять только в `mise.toml`.
