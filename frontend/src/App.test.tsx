import { MantineProvider } from '@mantine/core'
import { render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import App from './App'

vi.mock('./api', () => ({
  healthApiCheck: () => Promise.resolve({ data: { status: 'ok' } }),
}))

test('renders title and API status', async () => {
  render(
    <MantineProvider>
      <App />
    </MantineProvider>,
  )
  expect(screen.getByText('Календарь звонков')).toBeTruthy()
  expect(await screen.findByText('API: ok')).toBeTruthy()
})
