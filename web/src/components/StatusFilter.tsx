import { useAppDispatch, useAppSelector } from '../app/hooks'
import { setStatusFilter } from '../features/statusFilter/statusFilterSlice'
import type { StatusFilterValue } from '../features/statusFilter/statusFilterSlice'
import { RequestStatus, statusLabel } from '../types'
import styles from './StatusFilter.module.css'

const options: { value: StatusFilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: RequestStatus.Received, label: statusLabel(RequestStatus.Received) },
  { value: RequestStatus.InReview, label: statusLabel(RequestStatus.InReview) },
  { value: RequestStatus.Completed, label: statusLabel(RequestStatus.Completed) },
]

export function StatusFilter() {
  const dispatch = useAppDispatch()
  const selected = useAppSelector((state) => state.statusFilter.value)

  return (
    <div className={styles.filter} role="group" aria-label="Filter by status">
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          // aria-pressed tells screen readers which filter is on.
          aria-pressed={selected === option.value}
          className={`${styles.option} ${selected === option.value ? styles.active : ''}`}
          onClick={() => dispatch(setStatusFilter(option.value))}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
