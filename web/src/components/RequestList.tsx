import { getErrorMessage } from '../api/errorMessage'
import { useGetRequestsQuery } from '../api/requestsApi'
import { useAppSelector } from '../app/hooks'
import { RequestRow } from './RequestRow'
import styles from './RequestList.module.css'

export function RequestList() {
  const { data, isLoading, error } = useGetRequestsQuery()
  const filter = useAppSelector((state) => state.statusFilter.value)

  if (isLoading) {
    return <p className={styles.message}>Loading requests...</p>
  }
  if (error) {
    return (
      <p className={styles.message} role="alert">
        {getErrorMessage(error)}
      </p>
    )
  }

  const requests = (data ?? []).filter((r) => filter === 'all' || r.status === filter)

  if (requests.length === 0) {
    return <p className={styles.message}>No requests to show.</p>
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Requester</th>
          <th>Patient reference</th>
          <th>Status</th>
          <th>Created</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {requests.map((request) => (
          <RequestRow key={request.id} request={request} />
        ))}
      </tbody>
    </table>
  )
}
