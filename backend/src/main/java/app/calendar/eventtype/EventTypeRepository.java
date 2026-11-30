package app.calendar.eventtype;

import java.util.List;

public interface EventTypeRepository {

  List<EventType> findAll();

  java.util.Optional<EventType> findById(String id);

  void save(EventType eventType);
}
