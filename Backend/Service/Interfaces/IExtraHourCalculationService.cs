using Synaptica.API.Model;

namespace Synaptica.API.Service.Interfaces
{
    public interface IExtraHourCalculationService
    {
        Task<ExtraHourCalculation> DetermineExtraHourTypeAsync(DateTime date, TimeSpan startTime, TimeSpan endTime);
        Task<ExtraHourCalculation> CalculateExtraHoursWithAmountAsync(DateTime date, TimeSpan startTime, TimeSpan endTime, double employeeSalary);
    }
}
