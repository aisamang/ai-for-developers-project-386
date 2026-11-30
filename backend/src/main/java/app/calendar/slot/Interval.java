package app.calendar.slot;

import java.time.Instant;

/** Занятый интервал времени [startsAt, endsAt). */
public record Interval(Instant startsAt, Instant endsAt) {}
