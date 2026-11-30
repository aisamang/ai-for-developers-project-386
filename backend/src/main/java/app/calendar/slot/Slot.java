package app.calendar.slot;

import java.time.Instant;

/** Свободный Слот: интервал [startsAt, endsAt) в UTC. */
public record Slot(Instant startsAt, Instant endsAt) {

  boolean overlaps(Interval other) {
    return startsAt.isBefore(other.endsAt()) && other.startsAt().isBefore(endsAt);
  }
}
