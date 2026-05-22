using Synaptica.API.Data;
using Synaptica.API.Model;
using Synaptica.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Synaptica.API.Repositories.Implementations
{
    public class ActivityRepository : IActivityRepository
    {
        private readonly AppDbContext _context;

        public ActivityRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Activity>> GetAllAsync()
        {
            return await _context.Activities.AsNoTracking()
                .Include(a => a.Employee)
                .Include(a => a.Project)
                .OrderByDescending(a => a.ScheduledDate)
                .ToListAsync();
        }

        public async Task<Activity?> GetByIdAsync(long id)
        {
            return await _context.Activities.AsNoTracking()
                .Include(a => a.Employee)
                .Include(a => a.Project)
                .FirstOrDefaultAsync(a => a.Id == id);
        }

        public async Task<Activity> CreateAsync(Activity activity)
        {
            activity.CreatedAt = DateTime.UtcNow;
            activity.UpdatedAt = DateTime.UtcNow;
            _context.Activities.Add(activity);
            await _context.SaveChangesAsync();
            return activity;
        }

        public async Task<Activity> UpdateAsync(Activity activity)
        {
            activity.UpdatedAt = DateTime.UtcNow;
            _context.Activities.Update(activity);
            await _context.SaveChangesAsync();
            return activity;
        }

        public async Task<bool> DeleteAsync(long id)
        {
            var activity = await _context.Activities.FindAsync(id);
            if (activity == null) return false;

            _context.Activities.Remove(activity);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<Activity>> GetByEmployeeIdAsync(long employeeId)
        {
            return await _context.Activities.AsNoTracking()
                .Include(a => a.Project)
                .Where(a => a.EmployeeId == employeeId)
                .OrderByDescending(a => a.ScheduledDate)
                .ToListAsync();
        }

        public async Task<IEnumerable<Activity>> GetByProjectIdAsync(long projectId)
        {
            return await _context.Activities.AsNoTracking()
                .Include(a => a.Employee)
                .Where(a => a.ProjectId == projectId)
                .OrderByDescending(a => a.ScheduledDate)
                .ToListAsync();
        }

        public async Task<IEnumerable<Activity>> GetByDateRangeAsync(DateTime startDate, DateTime endDate)
        {
            return await _context.Activities.AsNoTracking()
                .Include(a => a.Employee)
                .Include(a => a.Project)
                .Where(a => a.ScheduledDate >= startDate && a.ScheduledDate <= endDate)
                .OrderBy(a => a.ScheduledDate)
                .ToListAsync();
        }

        public async Task<IEnumerable<Activity>> GetByEmployeeAndDateRangeAsync(long employeeId, DateTime startDate, DateTime endDate)
        {
            return await _context.Activities.AsNoTracking()
                .Include(a => a.Project)
                .Where(a => a.EmployeeId == employeeId && a.ScheduledDate >= startDate && a.ScheduledDate <= endDate)
                .OrderBy(a => a.ScheduledDate)
                .ToListAsync();
        }

        public async Task<IEnumerable<Activity>> GetByStatusAsync(string status)
        {
            return await _context.Activities.AsNoTracking()
                .Include(a => a.Employee)
                .Include(a => a.Project)
                .Where(a => a.Status == status)
                .OrderByDescending(a => a.ScheduledDate)
                .ToListAsync();
        }

        public async Task<IEnumerable<Activity>> GetOverdueActivitiesAsync()
        {
            var today = DateTime.Today;
            return await _context.Activities.AsNoTracking()
                .Include(a => a.Employee)
                .Include(a => a.Project)
                .Where(a => a.DueDate.HasValue && a.DueDate.Value.Date < today && a.Status != "completed")
                .OrderBy(a => a.DueDate)
                .ToListAsync();
        }

        public async Task<IEnumerable<Activity>> GetWeeklyActivitiesAsync(long employeeId, DateTime weekStart)
        {
            var weekEnd = weekStart.AddDays(7);
            return await _context.Activities.AsNoTracking()
                .Include(a => a.Project)
                .Where(a => a.EmployeeId == employeeId && a.ScheduledDate >= weekStart && a.ScheduledDate < weekEnd)
                .OrderBy(a => a.ScheduledDate)
                .ToListAsync();
        }

        public async Task<IEnumerable<Activity>> GetMonthlyActivitiesAsync(long employeeId, int year, int month)
        {
            return await _context.Activities.AsNoTracking()
                .Include(a => a.Project)
                .Where(a => a.EmployeeId == employeeId && a.ScheduledDate.Year == year && a.ScheduledDate.Month == month)
                .OrderBy(a => a.ScheduledDate)
                .ToListAsync();
        }
    }
}
