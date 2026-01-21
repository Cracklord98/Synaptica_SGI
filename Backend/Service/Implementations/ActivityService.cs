using ExtraHours.API.Model;
using ExtraHours.API.Repositories.Interfaces;
using ExtraHours.API.Service.Interface;

namespace ExtraHours.API.Service.Implementations
{
    public class ActivityService : IActivityService
    {
        private readonly IActivityRepository _activityRepository;
        private readonly IEmployeeRepository _employeeRepository;

        public ActivityService(IActivityRepository activityRepository, IEmployeeRepository employeeRepository)
        {
            _activityRepository = activityRepository;
            _employeeRepository = employeeRepository;
        }

        public async Task<IEnumerable<Activity>> GetAllActivitiesAsync()
        {
            return await _activityRepository.GetAllAsync();
        }

        public async Task<Activity?> GetActivityByIdAsync(long id)
        {
            return await _activityRepository.GetByIdAsync(id);
        }

        public async Task<Activity> CreateActivityAsync(Activity activity)
        {
            return await _activityRepository.CreateAsync(activity);
        }

        public async Task<Activity> UpdateActivityAsync(Activity activity)
        {
            if (activity.Status == "completed" && !activity.CompletedDate.HasValue)
            {
                activity.CompletedDate = DateTime.UtcNow;
            }
            return await _activityRepository.UpdateAsync(activity);
        }

        public async Task<bool> DeleteActivityAsync(long id)
        {
            return await _activityRepository.DeleteAsync(id);
        }

        public async Task<IEnumerable<Activity>> GetActivitiesByEmployeeAsync(long employeeId)
        {
            return await _activityRepository.GetByEmployeeIdAsync(employeeId);
        }

        public async Task<IEnumerable<Activity>> GetActivitiesByProjectAsync(long projectId)
        {
            return await _activityRepository.GetByProjectIdAsync(projectId);
        }

        public async Task<IEnumerable<Activity>> GetActivitiesByDateRangeAsync(DateTime startDate, DateTime endDate)
        {
            return await _activityRepository.GetByDateRangeAsync(startDate, endDate);
        }

        public async Task<IEnumerable<Activity>> GetEmployeeActivitiesByDateRangeAsync(long employeeId, DateTime startDate, DateTime endDate)
        {
            return await _activityRepository.GetByEmployeeAndDateRangeAsync(employeeId, startDate, endDate);
        }

        public async Task<IEnumerable<Activity>> GetOverdueActivitiesAsync()
        {
            return await _activityRepository.GetOverdueActivitiesAsync();
        }

        public async Task<object> GetWeeklyTrackingAsync(long employeeId, DateTime weekStart)
        {
            var activities = await _activityRepository.GetWeeklyActivitiesAsync(employeeId, weekStart);
            var employee = await _employeeRepository.GetByIdAsync(employeeId);

            var daysOfWeek = Enumerable.Range(0, 7)
                .Select(i => weekStart.AddDays(i))
                .ToList();

            var weeklyData = daysOfWeek.Select(day => new
            {
                date = day.ToString("yyyy-MM-dd"),
                dayOfWeek = day.DayOfWeek.ToString(),
                dayName = GetSpanishDayName(day.DayOfWeek),
                activities = activities
                    .Where(a => a.ScheduledDate.Date == day.Date)
                    .Select(a => new
                    {
                        id = a.Id,
                        title = a.Title,
                        projectName = a.Project?.Name ?? "Personal",
                        activityType = a.ActivityType,
                        estimatedHours = a.EstimatedHours,
                        actualHours = a.ActualHours,
                        status = a.Status,
                        priority = a.Priority,
                        dueDate = a.DueDate?.ToString("yyyy-MM-dd"),
                        daysRemaining = a.DaysRemaining,
                        isOverdue = a.IsOverdue,
                        comments = a.Comments
                    }),
                totalEstimatedHours = activities.Where(a => a.ScheduledDate.Date == day.Date).Sum(a => a.EstimatedHours),
                totalActualHours = activities.Where(a => a.ScheduledDate.Date == day.Date).Sum(a => a.ActualHours)
            });

            return new
            {
                employeeId,
                employeeName = employee?.name,
                weekStart = weekStart.ToString("yyyy-MM-dd"),
                weekEnd = weekStart.AddDays(6).ToString("yyyy-MM-dd"),
                days = weeklyData,
                weeklyTotals = new
                {
                    totalEstimatedHours = activities.Sum(a => a.EstimatedHours),
                    totalActualHours = activities.Sum(a => a.ActualHours),
                    totalActivities = activities.Count(),
                    completedActivities = activities.Count(a => a.Status == "completed"),
                    pendingActivities = activities.Count(a => a.Status == "pending")
                },
                byActivityType = activities
                    .GroupBy(a => a.ActivityType)
                    .Select(g => new
                    {
                        type = g.Key,
                        typeName = GetActivityTypeName(g.Key),
                        count = g.Count(),
                        totalHours = g.Sum(a => a.ActualHours)
                    }),
                byProject = activities
                    .GroupBy(a => a.ProjectId)
                    .Select(g => new
                    {
                        projectId = g.Key,
                        projectName = g.First().Project?.Name ?? "Personal",
                        count = g.Count(),
                        totalHours = g.Sum(a => a.ActualHours)
                    })
            };
        }

        public async Task<object> GetMonthlyTrackingAsync(long employeeId, int year, int month)
        {
            var activities = await _activityRepository.GetMonthlyActivitiesAsync(employeeId, year, month);
            var employee = await _employeeRepository.GetByIdAsync(employeeId);

            var daysInMonth = DateTime.DaysInMonth(year, month);
            var monthData = Enumerable.Range(1, daysInMonth)
                .Select(day => new DateTime(year, month, day))
                .Select(date => new
                {
                    date = date.ToString("yyyy-MM-dd"),
                    dayOfWeek = date.DayOfWeek.ToString(),
                    dayName = GetSpanishDayName(date.DayOfWeek),
                    dayNumber = date.Day,
                    weekNumber = GetWeekOfMonth(date),
                    activitiesCount = activities.Count(a => a.ScheduledDate.Date == date.Date),
                    totalHours = activities.Where(a => a.ScheduledDate.Date == date.Date).Sum(a => a.ActualHours)
                });

            return new
            {
                employeeId,
                employeeName = employee?.name,
                year,
                month,
                monthName = GetSpanishMonthName(month),
                calendar = monthData,
                monthlyTotals = new
                {
                    totalEstimatedHours = activities.Sum(a => a.EstimatedHours),
                    totalActualHours = activities.Sum(a => a.ActualHours),
                    totalActivities = activities.Count(),
                    completedActivities = activities.Count(a => a.Status == "completed"),
                    completionRate = activities.Any() ? Math.Round((double)activities.Count(a => a.Status == "completed") / activities.Count() * 100, 2) : 0
                },
                byActivityType = activities
                    .GroupBy(a => a.ActivityType)
                    .Select(g => new
                    {
                        type = g.Key,
                        typeName = GetActivityTypeName(g.Key),
                        count = g.Count(),
                        totalHours = g.Sum(a => a.ActualHours)
                    }),
                byProject = activities
                    .GroupBy(a => a.ProjectId)
                    .Select(g => new
                    {
                        projectId = g.Key,
                        projectName = g.First().Project?.Name ?? "Personal",
                        count = g.Count(),
                        totalHours = g.Sum(a => a.ActualHours)
                    }),
                byWeek = activities
                    .GroupBy(a => GetWeekOfMonth(a.ScheduledDate))
                    .OrderBy(g => g.Key)
                    .Select(g => new
                    {
                        weekNumber = g.Key,
                        activitiesCount = g.Count(),
                        totalHours = g.Sum(a => a.ActualHours)
                    })
            };
        }

        public async Task<object> GetActivityStatisticsAsync(long? employeeId, DateTime? startDate, DateTime? endDate)
        {
            IEnumerable<Activity> activities;

            if (employeeId.HasValue && startDate.HasValue && endDate.HasValue)
            {
                activities = await _activityRepository.GetByEmployeeAndDateRangeAsync(employeeId.Value, startDate.Value, endDate.Value);
            }
            else if (startDate.HasValue && endDate.HasValue)
            {
                activities = await _activityRepository.GetByDateRangeAsync(startDate.Value, endDate.Value);
            }
            else if (employeeId.HasValue)
            {
                activities = await _activityRepository.GetByEmployeeIdAsync(employeeId.Value);
            }
            else
            {
                activities = await _activityRepository.GetAllAsync();
            }

            var activityList = activities.ToList();

            return new
            {
                summary = new
                {
                    totalActivities = activityList.Count,
                    completedActivities = activityList.Count(a => a.Status == "completed"),
                    pendingActivities = activityList.Count(a => a.Status == "pending"),
                    inProgressActivities = activityList.Count(a => a.Status == "in_progress"),
                    overdueActivities = activityList.Count(a => a.IsOverdue),
                    totalEstimatedHours = Math.Round(activityList.Sum(a => a.EstimatedHours), 2),
                    totalActualHours = Math.Round(activityList.Sum(a => a.ActualHours), 2)
                },
                byStatus = activityList
                    .GroupBy(a => a.Status)
                    .Select(g => new { status = g.Key, count = g.Count(), hours = g.Sum(a => a.ActualHours) }),
                byType = activityList
                    .GroupBy(a => a.ActivityType)
                    .Select(g => new { type = g.Key, typeName = GetActivityTypeName(g.Key), count = g.Count(), hours = g.Sum(a => a.ActualHours) }),
                byPriority = activityList
                    .GroupBy(a => a.Priority)
                    .Select(g => new { priority = g.Key, count = g.Count() }),
                byProject = activityList
                    .Where(a => a.ProjectId.HasValue)
                    .GroupBy(a => a.ProjectId)
                    .Select(g => new { projectId = g.Key, projectName = g.First().Project?.Name, count = g.Count(), hours = g.Sum(a => a.ActualHours) })
            };
        }

        public async Task<object> GetTeamDashboardAsync(long? managerId, DateTime startDate, DateTime endDate)
        {
            var activities = await _activityRepository.GetByDateRangeAsync(startDate, endDate);
            var activityList = activities.ToList();

            // Si hay managerId, filtrar solo empleados de ese manager
            if (managerId.HasValue)
            {
                activityList = activityList.Where(a => a.Employee?.manager_id == managerId.Value).ToList();
            }

            return new
            {
                period = new { startDate = startDate.ToString("yyyy-MM-dd"), endDate = endDate.ToString("yyyy-MM-dd") },
                teamSummary = new
                {
                    totalActivities = activityList.Count,
                    totalHoursWorked = Math.Round(activityList.Sum(a => a.ActualHours), 2),
                    averageHoursPerActivity = activityList.Any() ? Math.Round(activityList.Average(a => a.ActualHours), 2) : 0,
                    completionRate = activityList.Any() ? Math.Round((double)activityList.Count(a => a.Status == "completed") / activityList.Count * 100, 2) : 0
                },
                byEmployee = activityList
                    .GroupBy(a => a.EmployeeId)
                    .Select(g => new
                    {
                        employeeId = g.Key,
                        employeeName = g.First().Employee?.name,
                        totalActivities = g.Count(),
                        completedActivities = g.Count(a => a.Status == "completed"),
                        totalHours = Math.Round(g.Sum(a => a.ActualHours), 2),
                        overdueCount = g.Count(a => a.IsOverdue)
                    })
                    .OrderByDescending(e => e.totalHours),
                byProject = activityList
                    .GroupBy(a => a.ProjectId)
                    .Select(g => new
                    {
                        projectId = g.Key,
                        projectName = g.First().Project?.Name ?? "Personal/Otros",
                        totalHours = Math.Round(g.Sum(a => a.ActualHours), 2),
                        activitiesCount = g.Count()
                    })
                    .OrderByDescending(p => p.totalHours),
                dailyDistribution = activityList
                    .GroupBy(a => a.ScheduledDate.Date)
                    .OrderBy(g => g.Key)
                    .Select(g => new
                    {
                        date = g.Key.ToString("yyyy-MM-dd"),
                        totalHours = Math.Round(g.Sum(a => a.ActualHours), 2),
                        activitiesCount = g.Count()
                    })
            };
        }

        private static string GetSpanishDayName(DayOfWeek day)
        {
            return day switch
            {
                DayOfWeek.Monday => "Lunes",
                DayOfWeek.Tuesday => "Martes",
                DayOfWeek.Wednesday => "Miércoles",
                DayOfWeek.Thursday => "Jueves",
                DayOfWeek.Friday => "Viernes",
                DayOfWeek.Saturday => "Sábado",
                DayOfWeek.Sunday => "Domingo",
                _ => day.ToString()
            };
        }

        private static string GetSpanishMonthName(int month)
        {
            return month switch
            {
                1 => "Enero",
                2 => "Febrero",
                3 => "Marzo",
                4 => "Abril",
                5 => "Mayo",
                6 => "Junio",
                7 => "Julio",
                8 => "Agosto",
                9 => "Septiembre",
                10 => "Octubre",
                11 => "Noviembre",
                12 => "Diciembre",
                _ => "Desconocido"
            };
        }

        private static string GetActivityTypeName(string type)
        {
            return type switch
            {
                "project" => "Proyecto",
                "personal" => "Personal",
                "meeting" => "Reunión",
                "training" => "Capacitación",
                "support" => "Soporte",
                "other" => "Otro",
                _ => type
            };
        }

        private static int GetWeekOfMonth(DateTime date)
        {
            var firstDayOfMonth = new DateTime(date.Year, date.Month, 1);
            return (date.Day + (int)firstDayOfMonth.DayOfWeek - 1) / 7 + 1;
        }
    }
}
