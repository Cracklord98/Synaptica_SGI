using Synaptica.API.Dto;
using Synaptica.API.Model;

namespace Synaptica.API.Repositories.Interfaces
{
    public interface IVacationRepository
    {
        Task<IEnumerable<VacationRequest>> GetAllAsync();
        Task<VacationRequest?> GetByIdAsync(long id);
        Task<IEnumerable<VacationRequest>> GetByEmployeeIdAsync(long employeeId);
        Task<IEnumerable<VacationRequest>> GetByStatusAsync(string status);
        Task<IEnumerable<VacationRequest>> GetPendingApprovalsAsync();
        Task<IEnumerable<VacationRequest>> GetCalendarViewAsync();
        Task<VacationRequest> CreateAsync(VacationRequest vacationRequest);
        Task<VacationRequest> UpdateAsync(VacationRequest vacationRequest);
        Task<bool> DeleteAsync(long id);
        Task<bool> ApproveAsync(long id, long approvedBy);
        Task<bool> RejectAsync(long id, long rejectedBy, string reason);
        Task<bool> HasOverlappingVacation(long employeeId, DateTime startDate, DateTime endDate, long? excludeId = null);
        Task<VacationBalance> GetBalanceAsync(long employeeId);
    }
}
