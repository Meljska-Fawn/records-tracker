using RecordsTracker.Api.Models;

namespace RecordsTracker.Api.Services;

// Implements IRequestService by keeping requests in a list in memory (lost when the app stops).
public class InMemoryRequestService : IRequestService
{
    private readonly List<RecordRequest> _requests = new();
    // Counter used to hand out unique IDs.
    private int _nextId = 1;

    // "=>" is shorthand for a method that just returns one expression.
    public IReadOnlyList<RecordRequest> GetAll() => _requests;

    // LINQ: FirstOrDefault returns the first match, or null if none. "r => ..." is a lambda
    // (a tiny inline function) that checks each request.
    public RecordRequest? GetById(int id) => _requests.FirstOrDefault(r => r.Id == id);

    public RecordRequest Create(string requesterName, string patientReference)
    {
        // Object initializer: creates the object and sets its properties in one go.
        var request = new RecordRequest
        {
            Id = _nextId++, // use the current value, then add 1 for next time
            RequesterName = requesterName,
            PatientReference = patientReference
        };
        _requests.Add(request);
        return request;
    }

    public RecordRequest? Advance(int id)
    {
        var request = GetById(id);
        // "?." only calls AdvanceStatus if request isn't null, so a missing ID doesn't crash.
        request?.AdvanceStatus();
        return request;
    }
}
