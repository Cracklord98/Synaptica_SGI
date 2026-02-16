using ExtraHours.API.Model;

namespace ExtraHours.API.Service.Interface
{
    public interface IDisabilityService
    {
        Task<IEnumerable<Disability>> GetAllDisabilitiesAsync();
        Task<Disability?> GetDisabilityByIdAsync(long id);
        Task<IEnumerable<Disability>> GetDisabilitiesByEmployeeIdAsync(long employeeId);
        Task<IEnumerable<Disability>> GetDisabilitiesByStatusAsync(string status);
        Task<Disability> CreateDisabilityAsync(Disability disability);
        Task<Disability> UpdateDisabilityAsync(long id, Disability disability);
        Task<bool> DeleteDisabilityAsync(long id);
        Task<Dictionary<string, int>> GetStatsAsync();
    }
}
