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

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
