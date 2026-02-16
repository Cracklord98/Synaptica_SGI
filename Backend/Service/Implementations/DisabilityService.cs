using ExtraHours.API.Model;
using ExtraHours.API.Repositories.Interfaces;
using ExtraHours.API.Service.Interface;

namespace ExtraHours.API.Service.Implementations
{
    public class DisabilityService : IDisabilityService
    {
        private readonly IDisabilityRepository _disabilityRepository;

        public DisabilityService(IDisabilityRepository disabilityRepository)
        {
            _disabilityRepository = disabilityRepository;
        }

        public async Task<IEnumerable<Disability>> GetAllDisabilitiesAsync()
        {
            return await _disabilityRepository.GetAllAsync();
        }

        public async Task<Disability?> GetDisabilityByIdAsync(long id)
        {
            return await _disabilityRepository.GetByIdAsync(id);
        }

        public async Task<IEnumerable<Disability>> GetDisabilitiesByEmployeeIdAsync(long employeeId)
        {
            return await _disabilityRepository.GetByEmployeeIdAsync(employeeId);
        }

        public async Task<IEnumerable<Disability>> GetDisabilitiesByStatusAsync(string status)
        {
            return await _disabilityRepository.GetByStatusAsync(status);
        }

        public async Task<Disability> CreateDisabilityAsync(Disability disability)
        {
            // Calculate days automatically
            disability.Days = (disability.EndDate - disability.StartDate).Days + 1;

            // Validate dates
            if (disability.StartDate > disability.EndDate)
            {
                throw new ArgumentException("La fecha de inicio no puede ser posterior a la fecha de fin");
            }

            // Check for overlapping disabilities
            var hasOverlap = await _disabilityRepository.HasOverlappingDisability(
                disability.EmployeeId,
                disability.StartDate,
                disability.EndDate
            );

            if (hasOverlap)
            {
                throw new InvalidOperationException("El empleado ya tiene una incapacidad activa en este período");
            }

            return await _disabilityRepository.CreateAsync(disability);
        }

        public async Task<Disability> UpdateDisabilityAsync(long id, Disability disability)
        {
            var existing = await _disabilityRepository.GetByIdAsync(id);
            if (existing == null)
            {
                throw new KeyNotFoundException($"Incapacidad con ID {id} no encontrada");
            }

            // Recalculate days if dates changed
            disability.Days = (disability.EndDate - disability.StartDate).Days + 1;

            // Validate dates
            if (disability.StartDate > disability.EndDate)
            {
                throw new ArgumentException("La fecha de inicio no puede ser posterior a la fecha de fin");
            }

            // Check for overlapping disabilities (excluding current one)
            var hasOverlap = await _disabilityRepository.HasOverlappingDisability(
                disability.EmployeeId,
                disability.StartDate,
                disability.EndDate,
                id
            );

            if (hasOverlap)
            {
                throw new InvalidOperationException("El empleado ya tiene una incapacidad activa en este período");
            }

            disability.Id = id;
            return await _disabilityRepository.UpdateAsync(disability);
        }

        public async Task<bool> DeleteDisabilityAsync(long id)
        {
            var existing = await _disabilityRepository.GetByIdAsync(id);
            if (existing == null)
            {
                throw new KeyNotFoundException($"Incapacidad con ID {id} no encontrada");
            }

            return await _disabilityRepository.DeleteAsync(id);
        }

        public async Task<Dictionary<string, int>> GetStatsAsync()
        {
            return await _disabilityRepository.GetStatsAsync();
        }
    }
}
