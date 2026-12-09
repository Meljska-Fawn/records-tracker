using Microsoft.Data.Sqlite;
using RecordsTracker.Api.Models;
using RecordsTracker.Api.Services;
using Xunit;

namespace RecordsTracker.Tests;

// IDisposable: xUnit calls Dispose() after each test, so the temp database is always cleaned up.
public class SqliteRequestServiceTests : IDisposable
{
    private readonly string _dbPath = Path.Combine(Path.GetTempPath(), $"records-{Guid.NewGuid():N}.db");
    private readonly SqliteRequestService _service;

    public SqliteRequestServiceTests()
    {
        var connectionString = $"Data Source={_dbPath}";
        // Build the real table from db/schema.sql so the test matches production.
        using (var connection = new SqliteConnection(connectionString))
        {
            connection.Open();
            using var command = connection.CreateCommand();
            command.CommandText = File.ReadAllText(FindSchema());
            command.ExecuteNonQuery();
        }
        _service = new SqliteRequestService(connectionString);
    }

    [Fact]
    public void Create_ThenGetById_ReturnsSavedRequest()
    {
        var created = _service.Create("Ann", "PT-0001");

        var loaded = _service.GetById(created.Id);

        Assert.NotNull(loaded);
        Assert.Equal("Ann", loaded.RequesterName);
        Assert.Equal("PT-0001", loaded.PatientReference);
        Assert.Equal(RequestStatus.Received, loaded.Status);
    }

    [Fact]
    public void Advance_SavesNewStatus()
    {
        var created = _service.Create("Ann", "PT-0001");

        _service.Advance(created.Id);

        Assert.Equal(RequestStatus.InReview, _service.GetById(created.Id)!.Status);
    }

    [Fact]
    public void Advance_WhenCompleted_Throws()
    {
        var created = _service.Create("Ann", "PT-0001");
        _service.Advance(created.Id);
        _service.Advance(created.Id);

        Assert.Throws<InvalidOperationException>(() => _service.Advance(created.Id));
    }

    [Fact]
    public void Advance_WhenMissing_ReturnsNull()
    {
        Assert.Null(_service.Advance(99));
    }

    public void Dispose()
    {
        // Sqlite pools connections; release them so the file can be deleted.
        SqliteConnection.ClearAllPools();
        File.Delete(_dbPath);
    }

    // Walks up from the test's output folder until it finds db/schema.sql.
    private static string FindSchema()
    {
        var dir = new DirectoryInfo(AppContext.BaseDirectory);
        while (dir is not null)
        {
            var candidate = Path.Combine(dir.FullName, "db", "schema.sql");
            if (File.Exists(candidate))
                return candidate;
            dir = dir.Parent;
        }
        throw new FileNotFoundException("db/schema.sql not found above the test output folder.");
    }
}
