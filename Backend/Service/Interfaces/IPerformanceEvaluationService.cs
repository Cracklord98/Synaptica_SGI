using System.Collections.Generic;
using System.Threading.Tasks;
using Synaptica.API.Model;

namespace Synaptica.API.Service.Interfaces
{
    public interface IPerformanceEvaluationService
    {
        Task<PerformanceEvaluation?> GetByIdAsync(long id);
        Task<PerformanceEvaluation?> GetLatestByEmployeeIdAsync(long employeeId);
        Task<List<PerformanceEvaluation>> GetByEmployeeIdAsync(long employeeId);
        Task<List<PerformanceEvaluation>> GetAllAsync();
        Task<PerformanceEvaluation> SaveEvaluationAsync(PerformanceEvaluation evaluation);
        Task DeleteEvaluationAsync(long id);
    }
}
