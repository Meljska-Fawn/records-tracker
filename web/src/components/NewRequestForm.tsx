import { useState } from 'react'
import type { FormEvent } from 'react'
import { getErrorMessage } from '../api/errorMessage'
import { useCreateRequestMutation } from '../api/requestsApi'
import styles from './NewRequestForm.module.css'

export function NewRequestForm() {
  const [createRequest, { isLoading }] = useCreateRequestMutation()
  const [requesterName, setRequesterName] = useState('')
  const [patientReference, setPatientReference] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent) {
    // Stops the browser from reloading the page when the form submits.
    event.preventDefault()
    setError(null)

    // The API checks these too. Checking here gives the user an instant message.
    if (requesterName.trim() === '') {
      setError('Requester name is required.')
      return
    }
    if (patientReference.trim() === '') {
      setError('Patient reference is required.')
      return
    }

    try {
      await createRequest({
        requesterName: requesterName.trim(),
        patientReference: patientReference.trim(),
      }).unwrap()
      setRequesterName('')
      setPatientReference('')
    } catch (e) {
      setError(getErrorMessage(e))
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label className={styles.field}>
        Requester name
        <input value={requesterName} onChange={(e) => setRequesterName(e.target.value)} />
      </label>
      <label className={styles.field}>
        Patient reference
        <input value={patientReference} onChange={(e) => setPatientReference(e.target.value)} />
      </label>
      <p className={styles.hint}>Use fake patient IDs only, such as PT-0001.</p>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <button type="submit" className={styles.submit} disabled={isLoading}>
        Create request
      </button>
    </form>
  )
}
