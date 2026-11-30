package app.calendar.slot;

import java.time.Clock;
import java.time.DayOfWeek;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.List;

/** Вычисляет свободные Слоты по правилам модели слотов; ничего не хранит. */
public class SlotCalculator {

  private final CalendarProperties properties;
  private final Clock clock;
  private final BookedIntervals bookedIntervals;

  public SlotCalculator(
      CalendarProperties properties, Clock clock, BookedIntervals bookedIntervals) {
    this.properties = properties;
    this.clock = clock;
    this.bookedIntervals = bookedIntervals;
  }

  /** Свободные Слоты заданной длительности на всё окно записи, по времени. */
  public List<Slot> freeSlots(int durationMinutes) {
    Instant now = clock.instant();
    LocalDate today = now.atZone(properties.timezone()).toLocalDate();
    Instant windowStart = today.atStartOfDay(properties.timezone()).toInstant();
    Instant windowEnd =
        today.plusDays(properties.windowDays()).atStartOfDay(properties.timezone()).toInstant();
    List<Interval> booked = bookedIntervals.between(windowStart, windowEnd);
    return candidates(durationMinutes).stream()
        .filter(slot -> booked.stream().noneMatch(slot::overlaps))
        .toList();
  }

  /**
   * Попадает ли начало в сетку Слотов (окно, рабочие часы, шаг, будущее) для длительности, без
   * учёта занятости.
   */
  public boolean isOnGrid(Instant startsAt, int durationMinutes) {
    return candidates(durationMinutes).stream().anyMatch(slot -> slot.startsAt().equals(startsAt));
  }

  /** Все Слоты сетки в будущем, без учёта занятости. */
  private List<Slot> candidates(int durationMinutes) {
    Instant now = clock.instant();
    LocalDate today = now.atZone(properties.timezone()).toLocalDate();
    List<Slot> slots = new ArrayList<>();
    for (int day = 0; day < properties.windowDays(); day++) {
      LocalDate date = today.plusDays(day);
      if (isWeekend(date)) {
        continue;
      }
      ZonedDateTime workEnd = date.atTime(properties.workEnd()).atZone(properties.timezone());
      ZonedDateTime start = date.atTime(properties.workStart()).atZone(properties.timezone());
      while (!start.plusMinutes(durationMinutes).isAfter(workEnd)) {
        Slot slot = new Slot(start.toInstant(), start.plusMinutes(durationMinutes).toInstant());
        if (slot.startsAt().isAfter(now)) {
          slots.add(slot);
        }
        start = start.plusMinutes(properties.slotStepMinutes());
      }
    }
    return slots;
  }

  private static boolean isWeekend(LocalDate date) {
    DayOfWeek dow = date.getDayOfWeek();
    return dow == DayOfWeek.SATURDAY || dow == DayOfWeek.SUNDAY;
  }
}
