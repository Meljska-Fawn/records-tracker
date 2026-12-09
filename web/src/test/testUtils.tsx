import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { Provider } from 'react-redux'
import { makeStore } from '../app/store'

// Renders a component inside a fresh Redux store, so tests do not share state.
export function renderWithStore(ui: ReactElement) {
  const store = makeStore()
  return { store, ...render(<Provider store={store}>{ui}</Provider>) }
}

export const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })

// The API sends plain text for 400 and 409 errors.
export const textResponse = (text: string, status: number) =>
  new Response(text, { status, headers: { 'Content-Type': 'text/plain' } })

// Replaces fetch with a fake. The handler gets the Request and returns a Response.
export function mockFetch(handler: (request: Request) => Response | Promise<Response>) {
  const fake = jest.fn(async (request: Request) => handler(request))
  globalThis.fetch = fake as unknown as typeof fetch
  return fake
}
