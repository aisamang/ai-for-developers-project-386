package app.calendar.eventtype;

import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

/** Начальные Типы встреч: только в профилях dev и test. */
@Configuration
@Profile({"dev", "test"})
class SeedEventTypes {

  @Bean
  ApplicationRunner eventTypesSeeder(EventTypeRepository repository) {
    return args -> {
      repository.save(new EventType("short", "Короткий звонок", "Быстрый вопрос", 15));
      repository.save(new EventType("long", "Длинный звонок", "Подробное обсуждение", 30));
    };
  }
}
