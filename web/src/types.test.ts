import { RequestStatus, statusLabel } from './types'

describe('statusLabel', () => {
  it('maps each numeric status to its label', () => {
    expect(statusLabel(RequestStatus.Received)).toBe('Received')
    expect(statusLabel(RequestStatus.InReview)).toBe('In review')
    expect(statusLabel(RequestStatus.Completed)).toBe('Completed')
  })

  it('uses the same numbers as the API', () => {
    expect(RequestStatus).toEqual({ Received: 0, InReview: 1, Completed: 2 })
  })
})
