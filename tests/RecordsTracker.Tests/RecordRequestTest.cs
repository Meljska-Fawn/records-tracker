using RecordsTracker.Api.Models;
using Xunit;

namespace RecordsTracker.Tests;

// xUnit test class: each [Fact] method below is one test the test runner executes.
// Pattern used: Arrange (set up), Act (do the thing), Assert (check the result).
public class RecordRequestTests
{
    [Fact]
    public void NewRequest_StartsAsReceived()
    {
        var request = new RecordRequest();
        // Assert.Equal(expected, actual) fails the test if they differ.
        Assert.Equal(RequestStatus.Received, request.Status);
    }

    [Fact]
    public void AdvanceStatus_MovesForwardOneStep()
    {
        var request = new RecordRequest();
        request.AdvanceStatus();
        Assert.Equal(RequestStatus.InReview, request.Status);
    }

    [Fact]
    public void AdvanceStatus_WhenCompleted_Throws()
    {
        var request = new RecordRequest();
        request.AdvanceStatus();
        request.AdvanceStatus();

        // Passes only if the code inside the lambda throws InvalidOperationException.
        Assert.Throws<InvalidOperationException>(() => request.AdvanceStatus());
    }
}
