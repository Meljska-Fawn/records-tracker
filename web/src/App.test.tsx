import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { RequestStatus } from './types'
import type { RecordRequest } from './types'
import { jsonResponse, mockFetch, renderWithStore, textResponse } from './test/testUtils'

const received: RecordRequest = {
  id: 1,
  requesterName: 'Ann',
  patientReference: 'PT-0001',
  status: RequestStatus.Received,
  createdAt: '2026-10-26T21:57:40.366Z',
}
const completed: RecordRequest = {
  id: 2,
  requesterName: 'Bob',
  patientReference: 'PT-0002',
  status: RequestStatus.Completed,
  createdAt: '2026-10-27T09:00:00.000Z',
}

describe('App', () => {
  it('shows requests from the API', async () => {
    mockFetch(() => jsonResponse([received, completed]))
    renderWithStore(<App />)

    expect(await screen.findByText('Ann')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()
  })

  it('shows an empty message when the list is empty', async () => {
    mockFetch(() => jsonResponse([]))
    renderWithStore(<App />)

    expect(await screen.findByText('No requests to show.')).toBeInTheDocument()
  })

  it('shows an error when the API cannot be reached', async () => {
    mockFetch(() => {
      throw new TypeError('Failed to fetch')
    })
    renderWithStore(<App />)

    expect(await screen.findByText(/Cannot reach the API/)).toBeInTheDocument()
  })

  it('filters the list by status', async () => {
    mockFetch(() => jsonResponse([received, completed]))
    renderWithStore(<App />)
    await screen.findByText('Ann')

    await userEvent.click(screen.getByRole('button', { name: 'Completed' }))

    expect(screen.queryByText('Ann')).not.toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()
  })

  it('disables Advance for a completed request', async () => {
    mockFetch(() => jsonResponse([received, completed]))
    renderWithStore(<App />)
    await screen.findByText('Ann')

    expect(screen.getByRole('button', { name: 'Advance request 1' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Advance request 2' })).toBeDisabled()
  })

  it('shows the API message when Advance returns 409', async () => {
    mockFetch((request) =>
      request.method === 'PUT'
        ? textResponse('A completed request cannot be advanced.', 409)
        : jsonResponse([received]),
    )
    renderWithStore(<App />)
    await screen.findByText('Ann')

    await userEvent.click(screen.getByRole('button', { name: 'Advance request 1' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'A completed request cannot be advanced.',
    )
  })

  it('advances a request and shows the new status', async () => {
    let current = received
    mockFetch((request) => {
      if (request.method === 'PUT') {
        current = { ...received, status: RequestStatus.InReview }
        return jsonResponse(current)
      }
      return jsonResponse([current])
    })
    renderWithStore(<App />)
    await screen.findByText('Ann')

    await userEvent.click(screen.getByRole('button', { name: 'Advance request 1' }))

    // The list loads again after the PUT, so the row shows the new label.
    const table = screen.getByRole('table')
    expect(await within(table).findByText('In review')).toBeInTheDocument()
  })

  it('rejects a blank form without calling the API', async () => {
    const fake = mockFetch(() => jsonResponse([]))
    renderWithStore(<App />)
    await screen.findByText('No requests to show.')
    fake.mockClear()

    await userEvent.click(screen.getByRole('button', { name: 'Create request' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Requester name is required.')

    await userEvent.type(screen.getByLabelText('Requester name'), 'Ann')
    await userEvent.click(screen.getByRole('button', { name: 'Create request' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Patient reference is required.')

    expect(fake).not.toHaveBeenCalled()
  })

  it('sends the form to the API and clears it', async () => {
    let created: unknown
    mockFetch(async (request) => {
      if (request.method === 'POST') {
        created = await request.json()
        return jsonResponse(received, 201)
      }
      return jsonResponse([])
    })
    renderWithStore(<App />)
    await screen.findByText('No requests to show.')

    await userEvent.type(screen.getByLabelText('Requester name'), '  Ann ')
    await userEvent.type(screen.getByLabelText('Patient reference'), 'PT-0001')
    await userEvent.click(screen.getByRole('button', { name: 'Create request' }))

    await waitFor(() =>
      expect(created).toEqual({ requesterName: 'Ann', patientReference: 'PT-0001' }),
    )
    await waitFor(() => expect(screen.getByLabelText('Requester name')).toHaveValue(''))
  })
})
