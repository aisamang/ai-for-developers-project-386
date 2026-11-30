import "@typespec/http";

using Http;

@service(#{ title: "Calendar API" })
@server("http://localhost:8080", "Local")
namespace Calendar;

model Health {
  status: "ok";
}

@route("/api/health")
interface HealthApi {
  @get check(): Health;
}

enum DurationMinutes {
  `15`: 15,
  `30`: 30,
}

model EventType {
  @pattern("^[a-z0-9]+(-[a-z0-9]+)*$")
  id: string;

  @maxLength(100)
  title: string;

  @maxLength(500)
  description?: string;

  durationMinutes: DurationMinutes;
}

@route("/api/event-types")
@tag("Guest")
interface EventTypesApi {
  @get list(): EventType[];
}
