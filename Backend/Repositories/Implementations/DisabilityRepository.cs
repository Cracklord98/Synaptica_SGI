using Microsoft.EntityFrameworkCore;
using ExtraHours.API.Data;
using ExtraHours.API.Model;
using ExtraHours.API.Repositories.Interfaces;

namespace ExtraHours.API.Repositories.Implementations
{
    public class DisabilityRepository : IDisabilityRepository
    {
        private readonly AppDbContext _context;

        public DisabilityRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Disability>> GetAllAsync()
        {
            return await _context.disabilities
                .Include(d => d.Employee)
                .OrderByDescending(d => d.CreatedAt)
                .ToListAsync();
        }

        public async Task<Disability?> GetByIdAsync(long id)
        {
            return await _context.disabilities
                .Include(d => d.Employee)
                .FirstOrDefaultAsync(d => d.Id == id);
        }

        public async Task<IEnumerable<Disability>> GetByEmployeeIdAsync(long employeeId)
        {
            return await _context.disabilities
                .Include(d => d.Employee)
                .Where(d => d.EmployeeId == employeeId)
                .OrderByDescending(d => d.StartDate)
                .ToListAsync();
        }

        public async Task<IEnumerable<Disability>> GetByStatusAsync(string status)
        {
            return await _context.disabilities
                .Include(d => d.Employee)
                .Where(d => d.Status == status)
                .OrderByDescending(d => d.StartDate)
                .ToListAsync();
        }

        public async Task<Disability> CreateAsync(Disability disability)
        {
            disability.CreatedAt = DateTime.UtcNow;
            _context.disabilities.Add(disability);
            await _context.SaveChangesAsync();
            return disability;
        }

        public async Task<Disability> UpdateAsync(Disability disability)
        {
            disability.UpdatedAt = DateTime.UtcNow;
            _context.disabilities.Update(disability);
            await _context.SaveChangesAsync();
            return disability;
        }

        public async Task<bool> DeleteAsync(long id)
        {
            var disability = await _context.disabilities.FindAsync(id);
            if (disability == null) return false;

            _context.disabilities.Remove(disability);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> HasOverlappingDisability(long employeeId, DateTime startDate, DateTime endDate, long? excludeId = null)
        {
            var query = _context.disabilities
                .Where(d => d.EmployeeId == employeeId &&
                           d.Status == "Active" &&
                           ((d.StartDate <= endDate && d.EndDate >= startDate)));

            if (excludeId.HasValue)
            {
                query = query.Where(d => d.Id != excludeId.Value);
            }

            return await query.AnyAsync();
        }

        public async Task<Dictionary<string, int>> GetStatsAsync()
        {
            var active = await _context.disabilities.CountAsync(d => d.Status == "Active");
            var thisMonth = await _context.disabilities
                .CountAsync(d => d.CreatedAt.Month == DateTime.UtcNow.Month &&
                               d.CreatedAt.Year == DateTime.UtcNow.Year);
            
            var avgDays = await _context.disabilities
                .Where(d => d.Status == "Completed")
                .AverageAsync(d => (double?)d.Days) ?? 0;

            var pendingCertificates = await _context.disabilities
                .CountAsync(d => string.IsNullOrEmpty(d.CertificatePath) && d.Days > 3);

            return new Dictionary<string, int>
            {
                { "active", active },
                { "thisMonth", thisMonth },
                { "avgDays", (int)Math.Round(avgDays) },
                { "pendingCertificates", pendingCertificates }
            };
        }
    }
}
