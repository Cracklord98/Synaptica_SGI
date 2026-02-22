using Synaptica.API.Model;

namespace Synaptica.API.Repositories.Interfaces
{
    public interface IDisabilityRepository
    {
        Task<IEnumerable<Disability>> GetAllAsync();
        Task<Disability?> GetByIdAsync(long id);
        Task<IEnumerable<Disability>> GetByEmployeeIdAsync(long employeeId);
        Task<IEnumerable<Disability>> GetByStatusAsync(string status);
        Task<Disability> CreateAsync(Disability disability);
        Task<Disability> UpdateAsync(Disability disability);
        Task<bool> DeleteAsync(long id);
        Task<bool> HasOverlappingDisability(long employeeId, DateTime startDate, DateTime endDate, long? excludeId = null);
        Task<Dictionary<string, int>> GetStatsAsync();
    }
}
