using System.Collections.Generic;
using System.Threading.Tasks;
using Synaptica.API.Model;

namespace Synaptica.API.Repositories.Interfaces
{
    public interface IPerformanceEvaluationRepository
    {
        Task<PerformanceEvaluation?> GetByIdAsync(long id);
        Task<PerformanceEvaluation?> GetLatestByEmployeeIdAsync(long employeeId);
        Task<List<PerformanceEvaluation>> GetByEmployeeIdAsync(long employeeId);
        Task<List<PerformanceEvaluation>> GetAllAsync();
        Task<PerformanceEvaluation> AddAsync(PerformanceEvaluation evaluation);
        Task UpdateAsync(PerformanceEvaluation evaluation);
        Task DeleteAsync(long id);
    }
}
