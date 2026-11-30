package app.calendar.eventtype;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
class EventTypeController {

  private final EventTypeRepository repository;

  EventTypeController(EventTypeRepository repository) {
    this.repository = repository;
  }

  @GetMapping("/api/event-types")
  List<EventType> list() {
    return repository.findAll();
  }
}
