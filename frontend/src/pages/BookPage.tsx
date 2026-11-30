import { Alert, Button, Container, Group, Loader, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { eventTypeApiGet, eventTypeApiSlots } from '../api'
import type { EventType, Slot } from '../api'

// День слота и границы окна считаются по поясу Владельца (см. GLOSSARY, ADR про слоты).
const OWNER_TIME_ZONE = 'Europe/Moscow'
const WINDOW_DAYS = 14
const DAY_MS = 24 * 60 * 60 * 1000

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'not-found' }
  | { status: 'ready'; eventType: EventType; slots: Slot[] }

const dayKeyFormat = new Intl.DateTimeFormat('en-CA', { timeZone: OWNER_TIME_ZONE })

function ownerDayKey(date: Date): string {
  return dayKeyFormat.format(date)
}

function windowDays(now: Date): string[] {
  return Array.from({ length: WINDOW_DAYS }, (_, i) => ownerDayKey(new Date(now.getTime() + i * DAY_MS)))
}

function dayLabel(key: string): { date: string; weekday: string } {
  const noon = new Date(`${key}T12:00:00+03:00`)
  return {
    date: new Intl.DateTimeFormat('ru-RU', {
      timeZone: OWNER_TIME_ZONE,
      day: 'numeric',
      month: 'short',
    }).format(noon),
    weekday: new Intl.DateTimeFormat('ru-RU', { timeZone: OWNER_TIME_ZONE, weekday: 'short' }).format(
      noon,
    ),
  }
}

const timeFormat = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' })

export default function BookPage() {
  const { id = '' } = useParams()
  const [state, setState] = useState<State>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [selectedDay, setSelectedDay] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    const apply = (next: State) => {
      if (cancelled) return
      setState(next)
      if (next.status === 'ready') {
        const first = next.slots[0]
        setSelectedDay(first ? ownerDayKey(new Date(first.startsAt)) : null)
      }
    }
    Promise.all([eventTypeApiGet({ path: { id } }), eventTypeApiSlots({ path: { id } })])
      .then(([eventType, slots]) => {
        if (eventType.response?.status === 404 || slots.response?.status === 404) {
          apply({ status: 'not-found' })
        } else if (eventType.data && slots.data) {
          apply({ status: 'ready', eventType: eventType.data, slots: slots.data })
        } else {
          apply({ status: 'error' })
        }
      })
      .catch(() => apply({ status: 'error' }))
    return () => {
      cancelled = true
    }
  }, [id, attempt])

  const reload = () => {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }

  return (
    <Container py="xl">
      {state.status === 'loading' && (
        <Group>
          <Loader size="sm" />
          <Text>Загрузка…</Text>
        </Group>
      )}
      {state.status === 'not-found' && <Alert color="red" title="Тип встречи не найден" />}
      {state.status === 'error' && (
        <Alert color="red" title="Не удалось загрузить свободное время">
          <Button onClick={reload}>Повторить</Button>
        </Alert>
      )}
      {state.status === 'ready' && (
        <Stack>
          <Title order={1}>{state.eventType.title}</Title>
          <Text c="dimmed">{state.eventType.durationMinutes} мин</Text>
          {state.slots.length === 0 ? (
            <Text>Нет свободного времени в ближайшие 14 дней</Text>
          ) : (
            <Slots slots={state.slots} selectedDay={selectedDay} onSelect={setSelectedDay} />
          )}
        </Stack>
      )}
    </Container>
  )
}

function Slots({
  slots,
  selectedDay,
  onSelect,
}: {
  slots: Slot[]
  selectedDay: string | null
  onSelect: (day: string) => void
}) {
  const [now] = useState(() => new Date())
  const slotsByDay = new Map<string, Slot[]>()
  for (const slot of slots) {
    const key = ownerDayKey(new Date(slot.startsAt))
    slotsByDay.set(key, [...(slotsByDay.get(key) ?? []), slot])
  }
  const browserTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const times = selectedDay ? (slotsByDay.get(selectedDay) ?? []) : []

  return (
    <>
      <Title order={2}>Выберите день</Title>
      <SimpleGrid cols={{ base: 2, sm: 4, md: 7 }}>
        {windowDays(now).map((key) => {
          const { date, weekday } = dayLabel(key)
          return (
            <Button
              key={key}
              variant={key === selectedDay ? 'filled' : 'default'}
              disabled={!slotsByDay.has(key)}
              onClick={() => onSelect(key)}
            >
              {date} {weekday}
            </Button>
          )
        })}
      </SimpleGrid>
      {selectedDay && (
        <>
          <Title order={2}>Выберите время</Title>
          <Text c="dimmed">Время указано в вашем часовом поясе: {browserTimeZone}</Text>
          <Group data-testid="times">
            {times.map((slot) => (
              <Button key={slot.startsAt} variant="light">
                {timeFormat.format(new Date(slot.startsAt))}
              </Button>
            ))}
          </Group>
        </>
      )}
    </>
  )
}
