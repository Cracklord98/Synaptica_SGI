using ExtraHours.API.Model;

namespace ExtraHours.API.Repositories.Interfaces
{
    public interface IActivityRepository
    {
        Task<IEnumerable<Activity>> GetAllAsync();
        Task<Activity?> GetByIdAsync(long id);
        Task<Activity> CreateAsync(Activity activity);
        Task<Activity> UpdateAsync(Activity activity);
        Task<bool> DeleteAsync(long id);
        Task<IEnumerable<Activity>> GetByEmployeeIdAsync(long employeeId);
        Task<IEnumerable<Activity>> GetByProjectIdAsync(long projectId);
        Task<IEnumerable<Activity>> GetByDateRangeAsync(DateTime startDate, DateTime endDate);
        Task<IEnumerable<Activity>> GetByEmployeeAndDateRangeAsync(long employeeId, DateTime startDate, DateTime endDate);
        Task<IEnumerable<Activity>> GetByStatusAsync(string status);
        Task<IEnumerable<Activity>> GetOverdueActivitiesAsync();
        Task<IEnumerable<Activity>> GetWeeklyActivitiesAsync(long employeeId, DateTime weekStart);
        Task<IEnumerable<Activity>> GetMonthlyActivitiesAsync(long employeeId, int year, int month);
    }
}
