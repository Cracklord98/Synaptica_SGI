using ExtraHours.API.Model;

namespace ExtraHours.API.Service.Interface
{
    public interface IActivityService
    {
        Task<IEnumerable<Activity>> GetAllActivitiesAsync();
        Task<Activity?> GetActivityByIdAsync(long id);
        Task<Activity> CreateActivityAsync(Activity activity);
        Task<Activity> UpdateActivityAsync(Activity activity);
        Task<bool> DeleteActivityAsync(long id);
        Task<IEnumerable<Activity>> GetActivitiesByEmployeeAsync(long employeeId);
        Task<IEnumerable<Activity>> GetActivitiesByProjectAsync(long projectId);
        Task<IEnumerable<Activity>> GetActivitiesByDateRangeAsync(DateTime startDate, DateTime endDate);
        Task<IEnumerable<Activity>> GetEmployeeActivitiesByDateRangeAsync(long employeeId, DateTime startDate, DateTime endDate);
        Task<IEnumerable<Activity>> GetOverdueActivitiesAsync();
        Task<object> GetWeeklyTrackingAsync(long employeeId, DateTime weekStart);
        Task<object> GetMonthlyTrackingAsync(long employeeId, int year, int month);
        Task<object> GetActivityStatisticsAsync(long? employeeId, DateTime? startDate, DateTime? endDate);
        Task<object> GetTeamDashboardAsync(long? managerId, DateTime startDate, DateTime endDate);
    }
}
