using Synaptica.API.Dto;
using Synaptica.API.Model;

namespace Synaptica.API.Service.Interfaces
{
    public interface IVacationService
    {
        Task<IEnumerable<VacationRequest>> GetAllVacationsAsync();
        Task<VacationRequest?> GetVacationByIdAsync(long id);
        Task<IEnumerable<VacationRequest>> GetVacationsByEmployeeIdAsync(long employeeId);
        Task<IEnumerable<VacationRequest>> GetPendingApprovalsAsync();
        Task<IEnumerable<VacationRequest>> GetCalendarViewAsync();
        Task<VacationBalance> GetVacationBalanceAsync(long employeeId);
        Task<VacationRequest> CreateVacationRequestAsync(VacationRequest vacationRequest);
        Task<VacationRequest> UpdateVacationRequestAsync(long id, VacationRequest vacationRequest);
        Task<bool> DeleteVacationRequestAsync(long id);
        Task<bool> ApproveVacationAsync(long id, long approvedBy);
        Task<bool> RejectVacationAsync(long id, long rejectedBy, string reason);
    }
}
