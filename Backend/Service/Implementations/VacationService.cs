using Synaptica.API.Dto;
using Synaptica.API.Model;
using Synaptica.API.Repositories.Interfaces;
using Synaptica.API.Service.Interfaces;

namespace Synaptica.API.Service.Implementations
{
    public class VacationService : IVacationService
    {
        private readonly IVacationRepository _vacationRepository;

        public VacationService(IVacationRepository vacationRepository)
        {
            _vacationRepository = vacationRepository;
        }

        public async Task<IEnumerable<VacationRequest>> GetAllVacationsAsync()
        {
            return await _vacationRepository.GetAllAsync();
        }

        public async Task<VacationRequest?> GetVacationByIdAsync(long id)
        {
            return await _vacationRepository.GetByIdAsync(id);
        }

        public async Task<IEnumerable<VacationRequest>> GetVacationsByEmployeeIdAsync(long employeeId)
        {
            return await _vacationRepository.GetByEmployeeIdAsync(employeeId);
        }

        public async Task<IEnumerable<VacationRequest>> GetPendingApprovalsAsync()
        {
            return await _vacationRepository.GetPendingApprovalsAsync();
        }

        public async Task<IEnumerable<VacationRequest>> GetCalendarViewAsync()
        {
            return await _vacationRepository.GetCalendarViewAsync();
        }

        public async Task<VacationBalance> GetVacationBalanceAsync(long employeeId)
        {
            return await _vacationRepository.GetBalanceAsync(employeeId);
        }

        public async Task<VacationRequest> CreateVacationRequestAsync(VacationRequest vacationRequest)
        {
            // Calculate days automatically
            vacationRequest.Days = (vacationRequest.EndDate - vacationRequest.StartDate).Days + 1;

            // Validate dates
            if (vacationRequest.StartDate > vacationRequest.EndDate)
            {
                throw new ArgumentException("La fecha de inicio no puede ser posterior a la fecha de fin");
            }

            // Check balance
            var balance = await _vacationRepository.GetBalanceAsync(vacationRequest.EmployeeId);
            if (balance.Available < vacationRequest.Days)
            {
                throw new InvalidOperationException($"Días insuficientes. Disponibles: {balance.Available}, Solicitados: {vacationRequest.Days}");
            }

            // Check for overlapping vacations
            var hasOverlap = await _vacationRepository.HasOverlappingVacation(
                vacationRequest.EmployeeId,
                vacationRequest.StartDate,
                vacationRequest.EndDate
            );

            if (hasOverlap)
            {
                throw new InvalidOperationException("Ya existe una solicitud de vacaciones en este período");
            }

            return await _vacationRepository.CreateAsync(vacationRequest);
        }

        public async Task<VacationRequest> UpdateVacationRequestAsync(long id, VacationRequest vacationRequest)
        {
            var existing = await _vacationRepository.GetByIdAsync(id);
            if (existing == null)
            {
                throw new KeyNotFoundException($"Solicitud de vacaciones con ID {id} no encontrada");
            }

            // Only allow updates if status is pending
            if (existing.Status != "pending")
            {
                throw new InvalidOperationException("Solo se pueden editar solicitudes pendientes");
            }

            // Recalculate days
            vacationRequest.Days = (vacationRequest.EndDate - vacationRequest.StartDate).Days + 1;

            // Validate dates
            if (vacationRequest.StartDate > vacationRequest.EndDate)
            {
                throw new ArgumentException("La fecha de inicio no puede ser posterior a la fecha de fin");
            }

            // Check balance
            var balance = await _vacationRepository.GetBalanceAsync(vacationRequest.EmployeeId);
            // Add back the days from the existing request when checking balance
            var availableWithCurrent = balance.Available + existing.Days;
            if (availableWithCurrent < vacationRequest.Days)
            {
                throw new InvalidOperationException($"Días insuficientes. Disponibles: {availableWithCurrent}, Solicitados: {vacationRequest.Days}");
            }

            // Check for overlapping vacations (excluding current one)
            var hasOverlap = await _vacationRepository.HasOverlappingVacation(
                vacationRequest.EmployeeId,
                vacationRequest.StartDate,
                vacationRequest.EndDate,
                id
            );

            if (hasOverlap)
            {
                throw new InvalidOperationException("Ya existe una solicitud de vacaciones en este período");
            }

            vacationRequest.Id = id;
            vacationRequest.Status = "pending"; // Ensure status remains pending
            return await _vacationRepository.UpdateAsync(vacationRequest);
        }

        public async Task<bool> DeleteVacationRequestAsync(long id)
        {
            var existing = await _vacationRepository.GetByIdAsync(id);
            if (existing == null)
            {
                throw new KeyNotFoundException($"Solicitud de vacaciones con ID {id} no encontrada");
            }

            // Only allow deletion if status is pending
            if (existing.Status != "pending")
            {
                throw new InvalidOperationException("Solo se pueden eliminar solicitudes pendientes");
            }

            return await _vacationRepository.DeleteAsync(id);
        }

        public async Task<bool> ApproveVacationAsync(long id, long approvedBy)
        {
            var existing = await _vacationRepository.GetByIdAsync(id);
            if (existing == null)
            {
                throw new KeyNotFoundException($"Solicitud de vacaciones con ID {id} no encontrada");
            }

            if (existing.Status != "pending")
            {
                throw new InvalidOperationException("Solo se pueden aprobar solicitudes pendientes");
            }

            return await _vacationRepository.ApproveAsync(id, approvedBy);
        }

        public async Task<bool> RejectVacationAsync(long id, long rejectedBy, string reason)
        {
            var existing = await _vacationRepository.GetByIdAsync(id);
            if (existing == null)
            {
                throw new KeyNotFoundException($"Solicitud de vacaciones con ID {id} no encontrada");
            }

            if (existing.Status != "pending")
            {
                throw new InvalidOperationException("Solo se pueden rechazar solicitudes pendientes");
            }

            return await _vacationRepository.RejectAsync(id, rejectedBy, reason);
        }
    }
}
