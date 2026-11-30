package app.calendar.slot;

import java.time.Clock;
import java.util.List;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@EnableConfigurationProperties(CalendarProperties.class)
class SlotConfiguration {

  @Bean
  @ConditionalOnMissingBean
  Clock clock() {
    return Clock.systemUTC();
  }

  /** Пока Записей нет, ничего не занято; тикет про Записи подставит свою реализацию. */
  @Bean
  @ConditionalOnMissingBean
  BookedIntervals bookedIntervals() {
    return (from, to) -> List.of();
  }

  @Bean
  SlotCalculator slotCalculator(
      CalendarProperties properties, Clock clock, BookedIntervals bookedIntervals) {
    return new SlotCalculator(properties, clock, bookedIntervals);
  }
}
