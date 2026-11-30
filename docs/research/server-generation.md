# Генерация серверной части из OpenAPI

Вопрос (ticket «Генерация серверной части из OpenAPI»): есть ли актуальный генератор серверных заготовок из OpenAPI для Spring Boot 4 / Java 21, который стоит подключить; если нет, как проверять совпадение сервера с контрактом тестами. Дата проверки: 2026-11-30.

## Вывод

1. Генератор существует и заявляет поддержку Spring Boot 4, но подключать его сейчас не стоит: контракт (`typespec/main.tsp`) пока состоит из одной операции `GET /api/health`, а `AGENTS.md` закрепляет «сервер пишется вручную по контракту». Выигрыш нулевой, цена (плагин, лишние зависимости, генерируемый код с Jackson 3 / springdoc) ненулевая. Вернуться к вопросу, когда в контракте появятся десятки операций и моделей.
2. Совпадение сервера с контрактом проверять тестами: `com.atlassian.oai:openapi-request-validator-mockmvc:3.0.0` (OpenApiValidationFilter + MockMvc) валидирует запрос и ответ каждого MockMvc-вызова против `typespec/tsp-output/openapi.yaml`.
3. Если генерация всё же понадобится: плагин `org.openapi.generator` 7.28.0, generatorName `spring`, `interfaceOnly=true`, `useSpringBoot4=true`, `useJackson3=true`, `useBeanValidation=true`, `documentationProvider=none`, `useTags=true`.

## Факты и источники

- openapi-generator: последний релиз v7.28.0 (2026-11-26); до этого 7.27.0 (2026-11-02), 7.26.0 (2026-10-06). Источники: GitHub Releases `OpenAPITools/openapi-generator`; Maven Central `org/openapitools/openapi-generator/maven-metadata.xml` (release 7.28.0).
- Gradle-плагин `org.openapi.generator`: 7.28.0, опубликован 2026-11-26 в Gradle Plugin Portal (`plugins.gradle.org/m2/org/openapitools/openapi-generator-gradle-plugin/maven-metadata.xml`). В Maven Central артефакт остановился на 7.14.0, поэтому подключать через `plugins {}` из Plugin Portal.
- Поддержка Spring Boot 4 в генераторе `spring`: опции `useSpringBoot4` (по умолчанию false; по умолчанию включён `useSpringBoot3`) и `useJackson3` («only allowed when useSpringBoot4 is set»). Также есть `interfaceOnly`, `delegatePattern`, `useBeanValidation` (по умолчанию true), `useRecords`, `useTags`, `documentationProvider` (по умолчанию springdoc), `annotationLibrary` (по умолчанию swagger2), `openApiNullable` (по умолчанию true). Источник: `docs/generators/spring.md` в теге v7.28.0 (raw.githubusercontent.com/OpenAPITools/openapi-generator/v7.28.0/docs/generators/spring.md). Поддержка Jackson 3 / Boot 4 для Java-клиентов появилась в 7.21.0, для kotlin в 7.25.0 (release notes).
- Не проверено запуском: сборку сгенерированного кода под Spring Boot 4.2.0 / Java 21 я не запускал, только прочитал документацию; открытые issues по Boot 4 касаются в основном kotlin-spring (#22411, #25845). Перед внедрением нужен пробный прогон.
- Версии проекта: Spring Boot 4.2.0 (Maven Central `org/springframework/boot/spring-boot`, release 4.2.0, 2026-11-19); `backend/build.gradle.kts` использует `spring-boot-starter-webmvc` и `spring-boot-starter-webmvc-test`.
- Валидатор контракта: артефакт `com.atlassian.oai:swagger-request-validator-mockmvc` 3.0.0 перемещён (relocation в POM) на `com.atlassian.oai:openapi-request-validator-mockmvc` 3.0.0 (Maven Central, 2026-05-13). Его POM зависит от `openapi-request-validator-core` 3.0.0 и `spring-test`. Совместимость именно со Spring Framework 7 запуском не проверена.
- Вход: TypeSpec выдаёт OpenAPI 3.0.0 (`typespec/tsp-output/openapi.yaml`, не в git, создаётся `mise run generate`).

## Как проверять без генератора

```kotlin
// backend/build.gradle.kts
testImplementation("com.atlassian.oai:openapi-request-validator-mockmvc:3.0.0")
```

```java
OpenApiValidationFilter filter = new OpenApiValidationFilter("../typespec/tsp-output/openapi.yaml");
mockMvc = MockMvcBuilders.webAppContextSetup(ctx).addFilters(filter).build();
// либо OpenApiValidationMatchers.openApi().isValid(specPath) в andExpect(...)
```

Тест контроллера падает, если путь, параметры, статус или тело ответа не соответствуют схеме. Спецификацию брать из `typespec/tsp-output`, чтобы источником истины оставался TypeSpec; тесты запускать после `mise run generate`. Имена классов валидатора (`OpenApiValidationFilter`, `OpenApiValidationMatchers`) указаны по памяти документации проекта; перед использованием сверить с README модуля.

## Если подключать генератор позже

Минимальный набор: `interfaceOnly=true` (интерфейсы с `@RequestMapping` и аннотациями Bean Validation, реализацию пишем сами), `useSpringBoot4=true`, `useJackson3=true`, `documentationProvider=none`, `annotationLibrary=none`, `openApiNullable=false` (меньше транзитивных зависимостей). Вывод в `build/generated`, не в git. Контрактные тесты остаются нужны: генератор не проверяет поведение ответов.
