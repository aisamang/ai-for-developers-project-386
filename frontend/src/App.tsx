import { Container, Text, Title } from '@mantine/core'
import { useEffect, useState } from 'react'
import { healthApiCheck } from './api'

export default function App() {
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    healthApiCheck()
      .then(({ data }) => setStatus(data?.status ?? 'error'))
      .catch(() => setStatus('error'))
  }, [])

  return (
    <Container py="xl">
      <Title order={1}>Календарь звонков</Title>
      <Text>API: {status}</Text>
    </Container>
  )
}
