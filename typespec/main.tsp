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
