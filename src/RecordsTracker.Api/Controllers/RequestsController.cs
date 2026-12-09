using Microsoft.AspNetCore.Mvc;
using RecordsTracker.Api.Models;
using RecordsTracker.Api.Services;

namespace RecordsTracker.Api.Controllers;

// A record: a short way to define a simple read-only data class.
// This is the JSON shape the client sends when creating a request.
public record CreateRequestDto(string RequesterName, string PatientReference);

// [Attributes] in square brackets add behavior to the class below.
// [ApiController] turns on API features; [Route] sets the URL: "[controller]" becomes "Requests",
// so this controller lives at /api/Requests.
[ApiController]
[Route("api/[controller]")]
public class RequestsController : ControllerBase
{
    // The service that does the real work. "readonly" means it can only be set in the constructor.
    private readonly IRequestService _service;

    // Constructor: ASP.NET passes in the service automatically (see AddSingleton in Program.cs).
    public RequestsController(IRequestService service)
    {
        _service = service;
    }

    // GET /api/Requests -> returns every request with HTTP 200 (Ok).
    [HttpGet]
    public ActionResult<IEnumerable<RecordRequest>> GetAll() => Ok(_service.GetAll());

    // GET /api/Requests/5 -> the {id} in the URL is passed into the id parameter.
    [HttpGet("{id}")]
    public ActionResult<RecordRequest> GetById(int id)
    {
        var request = _service.GetById(id);
        // "? :" is a shortcut if/else: 404 if nothing was found, otherwise 200 with the request.
        return request is null ? NotFound() : Ok(request);
    }

    // POST /api/Requests -> creates a new request from the JSON body.
    [HttpPost]
    public ActionResult<RecordRequest> Create(CreateRequestDto dto)
    {
        // Reject empty or whitespace-only names with HTTP 400.
        if (string.IsNullOrWhiteSpace(dto.RequesterName))
            return BadRequest("Requester name is required.");

        // Same check for the patient reference, so a null or blank value gives 400 instead of a 500.
        if (string.IsNullOrWhiteSpace(dto.PatientReference))
            return BadRequest("Patient reference is required.");

        var created = _service.Create(dto.RequesterName, dto.PatientReference);
        // Returns HTTP 201 plus a Location header pointing at the new request's GetById URL.
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    // PUT /api/Requests/5/advance -> moves the request to its next status.
    [HttpPut("{id}/advance")]
    public ActionResult<RecordRequest> Advance(int id)
    {
        // try/catch: run the code, and if it throws the named error, handle it instead of crashing.
        try
        {
            var request = _service.Advance(id);
            return request is null ? NotFound() : Ok(request);
        }
        catch (InvalidOperationException ex)
        {
            // Thrown when the request is already Completed. HTTP 409 = conflict with current state.
            return Conflict(ex.Message);
        }
    }
}
