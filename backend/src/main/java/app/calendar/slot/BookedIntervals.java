package app.calendar.slot;

import java.time.Instant;
import java.util.List;

/**
 * Шов для тикета про Записи: источник занятых интервалов. Вычисление Слотов исключает любой
 * свободный Слот, пересекающийся с возвращённым интервалом. Реализация по умолчанию ({@link
 * SlotConfiguration}) ничего не занимает; тикет про Записи заменяет её своим бином.
 */
public interface BookedIntervals {

  /** Занятые интервалы, пересекающие [from, to); допускается вернуть и больше. */
  List<Interval> between(Instant from, Instant to);
}
