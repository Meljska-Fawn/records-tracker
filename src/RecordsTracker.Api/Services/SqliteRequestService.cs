using System.Globalization;
using Microsoft.Data.Sqlite;
using RecordsTracker.Api.Models;

namespace RecordsTracker.Api.Services;

// Implements IRequestService by storing requests in a SQLite database.
// The SQL here matches the named queries in db/queries.sql.
public class SqliteRequestService : IRequestService
{
    private const string Columns = "Id, RequesterName, PatientReference, Status, CreatedAt";

    private readonly string _connectionString;

    public SqliteRequestService(string connectionString)
    {
        _connectionString = connectionString;
    }

    public IReadOnlyList<RecordRequest> GetAll()
    {
        // "using" closes the connection when the method ends, even if an error is thrown.
        using var connection = Open();
        using var command = connection.CreateCommand();
        command.CommandText = $"SELECT {Columns} FROM RecordRequests ORDER BY Id;";

        var results = new List<RecordRequest>();
        using var reader = command.ExecuteReader();
        while (reader.Read())
            results.Add(Map(reader));
        return results;
    }

    public RecordRequest? GetById(int id)
    {
        using var connection = Open();
        return Find(connection, id);
    }

    public RecordRequest Create(string requesterName, string patientReference)
    {
        using var connection = Open();
        using var command = connection.CreateCommand();
        // Status and CreatedAt come from the column defaults; RETURNING gives back the new row.
        command.CommandText = $@"
            INSERT INTO RecordRequests (RequesterName, PatientReference)
            VALUES (@RequesterName, @PatientReference)
            RETURNING {Columns};";
        command.Parameters.AddWithValue("@RequesterName", requesterName);
        command.Parameters.AddWithValue("@PatientReference", patientReference);

        using var reader = command.ExecuteReader();
        reader.Read();
        return Map(reader);
    }

    public RecordRequest? Advance(int id)
    {
        using var connection = Open();
        var request = Find(connection, id);
        if (request is null)
            return null;

        var previousStatus = request.Status;
        // The status rule lives in the model; this throws if the request is already Completed.
        request.AdvanceStatus();

        using var command = connection.CreateCommand();
        // "AND Status = @Previous" makes sure nobody else changed the row since we read it.
        command.CommandText = "UPDATE RecordRequests SET Status = @Status WHERE Id = @Id AND Status = @Previous;";
        command.Parameters.AddWithValue("@Status", (int)request.Status);
        command.Parameters.AddWithValue("@Id", id);
        command.Parameters.AddWithValue("@Previous", (int)previousStatus);

        if (command.ExecuteNonQuery() == 0)
            throw new InvalidOperationException("The request was changed by someone else. Try again.");

        return request;
    }

    private SqliteConnection Open()
    {
        var connection = new SqliteConnection(_connectionString);
        connection.Open();
        return connection;
    }

    private static RecordRequest? Find(SqliteConnection connection, int id)
    {
        using var command = connection.CreateCommand();
        command.CommandText = $"SELECT {Columns} FROM RecordRequests WHERE Id = @Id;";
        command.Parameters.AddWithValue("@Id", id);

        using var reader = command.ExecuteReader();
        return reader.Read() ? Map(reader) : null;
    }

    // Turns one database row into a RecordRequest. Columns are read by position (see Columns).
    private static RecordRequest Map(SqliteDataReader reader) =>
        RecordRequest.Restore(
            reader.GetInt32(0),
            reader.GetString(1),
            reader.GetString(2),
            (RequestStatus)reader.GetInt32(3),
            // CreatedAt is stored as ISO 8601 UTC text.
            DateTime.Parse(reader.GetString(4), CultureInfo.InvariantCulture, DateTimeStyles.AdjustToUniversal));
}
