import { RequestStatus } from '../../types'
import reducer, { setStatusFilter } from './statusFilterSlice'

describe('statusFilterSlice', () => {
  it('starts with all requests shown', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({ value: 'all' })
  })

  it('sets the filter to a status', () => {
    const state = reducer(undefined, setStatusFilter(RequestStatus.InReview))
    expect(state.value).toBe(RequestStatus.InReview)
  })

  it('sets the filter back to all', () => {
    const state = reducer({ value: RequestStatus.Completed }, setStatusFilter('all'))
    expect(state.value).toBe('all')
  })
})
