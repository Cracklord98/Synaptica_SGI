using System;
using Xunit;

public class NullabilityValidationTests
{
    [Fact]
    public void Test_NonNullableProperty_ShouldNotBeNull()
    {
        var compensationRequest = new CompensationRequest { Status = "Active" };
        Assert.NotNull(compensationRequest.Status);
    }

    [Fact]
    public void Test_GetByIdAsync_ShouldReturnNonNull()
    {
        var repository = new ManagerRepository();
        var result = repository.GetByIdAsync(1).Result;
        Assert.NotNull(result);
    }

    [Fact]
    public void Test_FindByRegistryAsync_ShouldReturnNonNull()
    {
        var service = new ExtraHourService();
        var result = service.FindByRegistryAsync(1).Result;
        Assert.NotNull(result);
    }
}