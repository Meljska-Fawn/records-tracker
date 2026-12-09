using Microsoft.Data.Sqlite;
using RecordsTracker.Api.Services;

// Creates the builder, which collects the app's settings and services before the app starts.
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

// Lets the app find and use controller classes (like RequestsController).
builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// Reads the SQLite connection string from appsettings.json. The database path in it is
// relative to the project folder, so turn it into a full path.
var connectionBuilder = new SqliteConnectionStringBuilder(
    builder.Configuration.GetConnectionString("RecordsDb"));
connectionBuilder.DataSource = Path.GetFullPath(
    connectionBuilder.DataSource, builder.Environment.ContentRootPath);
var connectionString = connectionBuilder.ToString();

// Dependency injection: whenever a class asks for an IRequestService, give it the one shared
// SqliteRequestService. "Singleton" = one instance for the whole life of the app.
builder.Services.AddSingleton<IRequestService>(new SqliteRequestService(connectionString));
// Builds the app from everything registered above.
var app = builder.Build();

// Configure the HTTP request pipeline.
// Only expose the OpenAPI (API description) endpoint when running locally.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

// Redirects http:// requests to https://.
app.UseHttpsRedirection();

// Enables authorization checks (nothing is protected yet, but this is the standard place for it).
app.UseAuthorization();

// Connects incoming URLs to the controller methods.
app.MapControllers();

// Starts the web server and keeps it running.
app.Run();
