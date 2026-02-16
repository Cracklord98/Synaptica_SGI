using Microsoft.EntityFrameworkCore;
using ExtraHours.API.Data;
using ExtraHours.API.Model;
using ExtraHours.API.Repositories.Interfaces;

namespace ExtraHours.API.Repositories.Implementations
{
    public class VacationRepository : IVacationRepository
    {
        private readonly AppDbContext _context;

        public VacationRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<VacationRequest>> GetAllAsync()
        {
            return await _context.vacationRequests
                .Include(vr => vr.Employee)
                .Include(vr => vr.Approver)
                .OrderByDescending(vr => vr.CreatedAt)
                .ToListAsync();
        }

        public async Task<VacationRequest?> GetByIdAsync(long id)
        {
            return await _context.vacationRequests
                .Include(vr => vr.Employee)
                .Include(vr => vr.Approver)
                .FirstOrDefaultAsync(vr => vr.Id == id);
        }

        public async Task<IEnumerable<VacationRequest>> GetByEmployeeIdAsync(long employeeId)
        {
            return await _context.vacationRequests
                .Include(vr => vr.Employee)
                .Include(vr => vr.Approver)
                .Where(vr => vr.EmployeeId == employeeId)
                .OrderByDescending(vr => vr.StartDate)
                .ToListAsync();
        }

        public async Task<IEnumerable<VacationRequest>> GetByStatusAsync(string status)
        {
            return await _context.vacationRequests
                .Include(vr => vr.Employee)
                .Include(vr => vr.Approver)
                .Where(vr => vr.Status == status)
                .OrderByDescending(vr => vr.StartDate)
                .ToListAsync();
        }

        public async Task<IEnumerable<VacationRequest>> GetPendingApprovalsAsync()
        {
            return await _context.vacationRequests
                .Include(vr => vr.Employee)
                .Where(vr => vr.Status == "pending")
                .OrderBy(vr => vr.CreatedAt)
                .ToListAsync();
        }

        public async Task<IEnumerable<VacationRequest>> GetCalendarViewAsync()
        {
            return await _context.vacationRequests
                .Include(vr => vr.Employee)
                .Where(vr => vr.Status == "approved" || vr.Status == "pending")
                .OrderBy(vr => vr.StartDate)
                .ToListAsync();
        }

        public async Task<VacationRequest> CreateAsync(VacationRequest vacationRequest)
        {
            vacationRequest.CreatedAt = DateTime.UtcNow;
            vacationRequest.Status = "pending";
            _context.vacationRequests.Add(vacationRequest);
            await _context.SaveChangesAsync();
            return vacationRequest;
        }

        public async Task<VacationRequest> UpdateAsync(VacationRequest vacationRequest)
        {
            vacationRequest.UpdatedAt = DateTime.UtcNow;
            _context.vacationRequests.Update(vacationRequest);
            await _context.SaveChangesAsync();
            return vacationRequest;
        }

        public async Task<bool> DeleteAsync(long id)
        {
            var vacationRequest = await _context.vacationRequests.FindAsync(id);
            if (vacationRequest == null) return false;

            _context.vacationRequests.Remove(vacationRequest);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> ApproveAsync(long id, long approvedBy)
        {
            var vacation = await _context.vacationRequests.FindAsync(id);
            if (vacation == null) return false;

            vacation.Status = "approved";
            vacation.ApprovedBy = approvedBy;
            vacation.ApprovedAt = DateTime.UtcNow;
            vacation.UpdatedAt = DateTime.UtcNow;
            
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> RejectAsync(long id, long rejectedBy, string reason)
        {
            var vacation = await _context.vacationRequests.FindAsync(id);
            if (vacation == null) return false;

            vacation.Status = "rejected";
            vacation.ApprovedBy = rejectedBy;
            vacation.ApprovedAt = DateTime.UtcNow;
            vacation.RejectionReason = reason;
            vacation.UpdatedAt = DateTime.UtcNow;
            
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> HasOverlappingVacation(long employeeId, DateTime startDate, DateTime endDate, long? excludeId = null)
        {
            var query = _context.vacationRequests
                .Where(vr => vr.EmployeeId == employeeId &&
                            (vr.Status == "approved" || vr.Status == "pending") &&
                            ((vr.StartDate <= endDate && vr.EndDate >= startDate)));

            if (excludeId.HasValue)
            {
                query = query.Where(vr => vr.Id != excludeId.Value);
            }

            return await query.AnyAsync();
        }

        public async Task<VacationBalance> GetBalanceAsync(long employeeId)
        {
            // Días totales anuales (estándar Colombia)
            const int totalAnnualDays = 15;

            // Días usados (aprobados)
            var usedDays = await _context.vacationRequests
                .Where(vr => vr.EmployeeId == employeeId && vr.Status == "approved")
                .SumAsync(vr => (int?)vr.Days) ?? 0;

            // Días pendientes de aprobación
            var pendingDays = await _context.vacationRequests
                .Where(vr => vr.EmployeeId == employeeId && vr.Status == "pending")
                .SumAsync(vr => (int?)vr.Days) ?? 0;

            // Días disponibles
            var availableDays = totalAnnualDays - usedDays - pendingDays;

            return new VacationBalance
            {
                EmployeeId = employeeId,
                Total = totalAnnualDays,
                Used = usedDays,
                Pending = pendingDays,
                Available = Math.Max(0, availableDays) // No permitir negativos
            };
        }
    }
}
