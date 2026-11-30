package app.calendar.eventtype;

import java.util.List;

public interface EventTypeRepository {

  List<EventType> findAll();

  void save(EventType eventType);
}
