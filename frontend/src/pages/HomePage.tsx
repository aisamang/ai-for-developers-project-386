import { Button, Container, Text, Title } from '@mantine/core'
import { Link } from 'react-router'

export default function HomePage() {
  return (
    <Container py="xl">
      <Title order={1}>Календарь звонков</Title>
      <Text my="md">
        Выберите тип встречи, подходящее время и подтвердите запись. Встречи длятся 15 или 30
        минут.
      </Text>
      <Button component={Link} to="/book">
        Записаться
      </Button>
    </Container>
  )
}
