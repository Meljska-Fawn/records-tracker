import { useState } from 'react'
import { getErrorMessage } from '../api/errorMessage'
import { useAdvanceRequestMutation } from '../api/requestsApi'
import { RequestStatus, statusLabel } from '../types'
import type { RecordRequest } from '../types'
import styles from './RequestList.module.css'

export function RequestRow({ request }: { request: RecordRequest }) {
  const [advance, { isLoading }] = useAdvanceRequestMutation()
  const [error, setError] = useState<string | null>(null)

  async function handleAdvance() {
    setError(null)
    try {
      // unwrap() throws if the API returns an error, so the catch block can show the message.
      await advance(request.id).unwrap()
    } catch (e) {
      setError(getErrorMessage(e))
    }
  }

  return (
    <tr>
      <td>{request.id}</td>
      <td>{request.requesterName}</td>
      <td>{request.patientReference}</td>
      <td>
        <span className={`${styles.badge} ${styles[`status${request.status}`]}`}>
          {statusLabel(request.status)}
        </span>
      </td>
      <td>{new Date(request.createdAt).toLocaleString()}</td>
      <td>
        <button
          type="button"
          className={styles.advance}
          disabled={request.status === RequestStatus.Completed || isLoading}
          onClick={handleAdvance}
          aria-label={`Advance request ${request.id}`}
        >
          Advance
        </button>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
      </td>
    </tr>
  )
}
