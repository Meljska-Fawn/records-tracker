import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RequestStatus } from '../../types'

// 'all' shows every request. A number shows only requests with that status.
export type StatusFilterValue = 'all' | RequestStatus

interface StatusFilterState {
  value: StatusFilterValue
}

const initialState: StatusFilterState = { value: 'all' }

// A slice holds one piece of state and the actions that change it. This one holds UI state only.
const statusFilterSlice = createSlice({
  name: 'statusFilter',
  initialState,
  reducers: {
    setStatusFilter(state, action: PayloadAction<StatusFilterValue>) {
      state.value = action.payload
    },
  },
})

export const { setStatusFilter } = statusFilterSlice.actions
export default statusFilterSlice.reducer
