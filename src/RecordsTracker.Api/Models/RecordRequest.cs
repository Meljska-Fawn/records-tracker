namespace RecordsTracker.Api.Models;

public class RecordRequest
{
    public int Id { get; set; }
    public string RequesterName { get; set; } = string.Empty;
    public string PatientReference { get; set; } = string.Empty; // fake IDs only
    public RequestStatus Status { get; private set; } = RequestStatus.Received;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public void AdvanceStatus()
    {
        if (Status == RequestStatus.Completed)
            throw new InvalidOperationException("A completed request cannot be advanced.");

        Status = Status + 1;
    }
}