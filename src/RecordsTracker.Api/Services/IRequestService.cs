using RecordsTracker.Api.Models;

namespace RecordsTracker.Api.Services;

// An interface: a list of methods a class promises to have, with no code inside.
// The controller depends on this, so the storage can be swapped (e.g. for a database) later.
public interface IRequestService
{
    IReadOnlyList<RecordRequest> GetAll();
    // The "?" means this can return null (nothing found).
    RecordRequest? GetById(int id);
    RecordRequest Create(string requesterName, string patientReference);
    RecordRequest? Advance(int id);
}
