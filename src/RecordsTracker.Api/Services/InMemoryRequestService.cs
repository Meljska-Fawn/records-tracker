using RecordsTracker.Api.Models;

namespace RecordsTracker.Api.Services;

public class InMemoryRequestService : IRequestService
{
    private readonly List<RecordRequest> _requests = new();
    private int _nextId = 1;

    public IReadOnlyList<RecordRequest> GetAll() => _requests;

    public RecordRequest? GetById(int id) => _requests.FirstOrDefault(r => r.Id == id);

    public RecordRequest Create(string requesterName, string patientReference)
    {
        var request = new RecordRequest
        {
            Id = _nextId++,
            RequesterName = requesterName,
            PatientReference = patientReference
        };
        _requests.Add(request);
        return request;
    }

    public RecordRequest? Advance(int id)
    {
        var request = GetById(id);
        request?.AdvanceStatus();
        return request;
    }
}