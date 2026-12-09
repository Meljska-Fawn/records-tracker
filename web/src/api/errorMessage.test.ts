import { getErrorMessage } from './errorMessage'

describe('getErrorMessage', () => {
  it('returns plain text sent by the API', () => {
    expect(getErrorMessage({ status: 409, data: 'A completed request cannot be advanced.' })).toBe(
      'A completed request cannot be advanced.',
    )
  })

  it('returns the title of a problem object', () => {
    expect(getErrorMessage({ status: 400, data: { title: 'One or more validation errors.' } })).toBe(
      'One or more validation errors.',
    )
  })

  it('explains a network failure', () => {
    expect(getErrorMessage({ status: 'FETCH_ERROR', error: 'TypeError' })).toMatch(/Cannot reach the API/)
  })

  it('falls back to a general message', () => {
    expect(getErrorMessage(undefined)).toBe('Something went wrong.')
  })
})
