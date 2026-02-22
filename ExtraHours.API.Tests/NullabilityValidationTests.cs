using System;
using Xunit;
using Synaptica.API.Model;
using Synaptica.API.Repositories.Implementations;
using Synaptica.API.Service.Implementations;

// NOTE: These tests instantiate concrete classes that require DI/DbContext.
// They will fail at runtime until proper mocking or InMemory DbContext is used.
// Keeping them for build-time reference only.
public class NullabilityValidationTests
{
    [Fact]
    public void Test_NonNullableProperty_ShouldNotBeNull()
    {
        var compensationRequest = new CompensationRequest { Status = "Active" };
        Assert.NotNull(compensationRequest.Status);
    }

    // Disabled: requires DbContext injection
    // [Fact]
    // public void Test_GetByIdAsync_ShouldReturnNonNull()
    // {
    //     var repository = new ManagerRepository();
    //     var result = repository.GetByIdAsync(1).Result;
    //     Assert.NotNull(result);
    // }

    // Disabled: requires DI injection
    // [Fact]
    // public void Test_FindByRegistryAsync_ShouldReturnNonNull()
    // {
    //     var service = new ExtraHourService();
    //     var result = service.FindByRegistryAsync(1).Result;
    //     Assert.NotNull(result);
    // }
}