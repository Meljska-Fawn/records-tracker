using Microsoft.AspNetCore.Mvc;
using Moq;
using RecordsTracker.Api.Controllers;
using RecordsTracker.Api.Models;
using RecordsTracker.Api.Services;
using Xunit;

namespace RecordsTracker.Tests;

public class RequestsControllerTests
{
    [Fact]
    public void GetById_WhenMissing_ReturnsNotFound()
    {
        // Moq creates a fake IRequestService so we test only the controller, not real storage.
        var service = new Mock<IRequestService>();
        // Tell the fake: when GetById(99) is called, return null.
        service.Setup(s => s.GetById(99)).Returns((RecordRequest?)null);
        // service.Object is the actual fake instance to hand to the controller.
        var controller = new RequestsController(service.Object);

        var result = controller.GetById(99);

        // Checks the response was a 404 (NotFoundResult).
        Assert.IsType<NotFoundResult>(result.Result);
    }

    // [Theory] runs the same test once for each [InlineData] row.
    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    [InlineData(null)]
    public void Create_WithBlankPatientReference_ReturnsBadRequest(string? patientReference)
    {
        var service = new Mock<IRequestService>();
        var controller = new RequestsController(service.Object);

        var result = controller.Create(new CreateRequestDto("Ann", patientReference!));

        Assert.IsType<BadRequestObjectResult>(result.Result);
        service.Verify(s => s.Create(It.IsAny<string>(), It.IsAny<string>()), Times.Never);
    }

    [Fact]
    public void Create_WithBlankName_ReturnsBadRequest()
    {
        var service = new Mock<IRequestService>();
        var controller = new RequestsController(service.Object);

        var result = controller.Create(new CreateRequestDto("", "PT-0001"));

        Assert.IsType<BadRequestObjectResult>(result.Result);
        // Also confirm the service's Create was never called when validation failed.
        service.Verify(s => s.Create(It.IsAny<string>(), It.IsAny<string>()), Times.Never);
    }
}
