// The API sends status as a number. These values match the RequestStatus enum in the C# API.
// A const object replaces a TypeScript enum because this project sets "erasableSyntaxOnly".
export const RequestStatus = {
  Received: 0,
  InReview: 1,
  Completed: 2,
} as const

export type RequestStatus = (typeof RequestStatus)[keyof typeof RequestStatus]

export interface RecordRequest {
  id: number
  requesterName: string
  patientReference: string
  status: RequestStatus
  createdAt: string // UTC ISO 8601 text
}

export interface CreateRequestDto {
  requesterName: string
  patientReference: string
}

const statusLabels: Record<RequestStatus, string> = {
  [RequestStatus.Received]: 'Received',
  [RequestStatus.InReview]: 'In review',
  [RequestStatus.Completed]: 'Completed',
}

export const statusLabel = (status: RequestStatus): string => statusLabels[status]
