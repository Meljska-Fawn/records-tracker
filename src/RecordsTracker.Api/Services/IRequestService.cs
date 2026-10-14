using RecordsTracker.Api.Models;

namespace RecordsTracker.Api.Services;

public interface IRequestService
{
    IReadOnlyList<RecordRequest> GetAll();
    RecordRequest? GetById(int id);
    RecordRequest Create(string requesterName, string patientReference);
    RecordRequest? Advance(int id);
}