namespace RecordsTracker.Api.Models;

// A model: a plain class that describes one records request.
public class RecordRequest
{
    // { get; set; } is a "property": a field others can read and change.
    public int Id { get; set; }
    // "= string.Empty" gives a default value so the string is never null.
    public string RequesterName { get; set; } = string.Empty;
    public string PatientReference { get; set; } = string.Empty; // fake IDs only
    // "private set" means outside code can read Status but only this class can change it
    // (so it must go through AdvanceStatus).
    public RequestStatus Status { get; private set; } = RequestStatus.Received;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Rebuilds a request that was loaded from storage. Status has a "private set", so only
    // code inside this class can set it directly; this factory is the one way in for stored data.
    public static RecordRequest Restore(
        int id, string requesterName, string patientReference, RequestStatus status, DateTime createdAt) =>
        new()
        {
            Id = id,
            RequesterName = requesterName,
            PatientReference = patientReference,
            Status = status,
            CreatedAt = createdAt
        };

    // Moves the request to the next stage: Received -> InReview -> Completed.
    public void AdvanceStatus()
    {
        if (Status == RequestStatus.Completed)
            throw new InvalidOperationException("A completed request cannot be advanced.");

        // Enums are numbers underneath (0, 1, 2), so +1 moves to the next one.
        Status = Status + 1;
    }
}
