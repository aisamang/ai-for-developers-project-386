package app.calendar.eventtype;

import java.util.List;

public interface EventTypeRepository {

  List<EventType> findAll();

  void save(EventType eventType);

  /** Сохраняет Тип встречи, если id свободен; иначе возвращает false. */
  boolean saveIfAbsent(EventType eventType);
}
