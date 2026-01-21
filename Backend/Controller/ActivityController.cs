using ExtraHours.API.Model;
using ExtraHours.API.Service.Interface;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ExtraHours.API.Controller
{
    [Route("api/activities")]
    [ApiController]
    [Authorize]
    public class ActivityController : ControllerBase
    {
        private readonly IActivityService _activityService;

        public ActivityController(IActivityService activityService)
        {
            _activityService = activityService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllActivities()
        {
            var activities = await _activityService.GetAllActivitiesAsync();
            return Ok(MapActivities(activities));
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetActivityById(long id)
        {
            var activity = await _activityService.GetActivityByIdAsync(id);
            if (activity == null)
                return NotFound(new { error = "Actividad no encontrada" });
            return Ok(MapActivity(activity));
        }

        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetActivitiesByEmployee(long employeeId)
        {
            var activities = await _activityService.GetActivitiesByEmployeeAsync(employeeId);
            return Ok(MapActivities(activities));
        }

        [HttpGet("my-activities")]
        public async Task<IActionResult> GetMyActivities()
        {
            var userId = User.Claims.FirstOrDefault(c => c.Type == "id")?.Value;
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { error = "No se pudo obtener el ID del usuario" });

            var activities = await _activityService.GetActivitiesByEmployeeAsync(long.Parse(userId));
            return Ok(MapActivities(activities));
        }

        [HttpGet("project/{projectId}")]
        public async Task<IActionResult> GetActivitiesByProject(long projectId)
        {
            var activities = await _activityService.GetActivitiesByProjectAsync(projectId);
            return Ok(MapActivities(activities));
        }

        [HttpGet("date-range")]
        public async Task<IActionResult> GetActivitiesByDateRange([FromQuery] string startDate, [FromQuery] string endDate)
        {
            if (!DateTime.TryParse(startDate, out var start) || !DateTime.TryParse(endDate, out var end))
                return BadRequest(new { error = "Formato de fecha inválido" });

            var activities = await _activityService.GetActivitiesByDateRangeAsync(start, end);
            return Ok(MapActivities(activities));
        }

        [HttpGet("overdue")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> GetOverdueActivities()
        {
            var activities = await _activityService.GetOverdueActivitiesAsync();
            return Ok(MapActivities(activities));
        }

        [HttpGet("weekly-tracking")]
        public async Task<IActionResult> GetWeeklyTracking([FromQuery] long? employeeId, [FromQuery] string? weekStart)
        {
            var userId = employeeId ?? long.Parse(User.Claims.FirstOrDefault(c => c.Type == "id")?.Value ?? "0");
            var startDate = string.IsNullOrEmpty(weekStart)
                ? GetStartOfWeek(DateTime.Today)
                : DateTime.Parse(weekStart);

            var tracking = await _activityService.GetWeeklyTrackingAsync(userId, startDate);
            return Ok(tracking);
        }

        [HttpGet("monthly-tracking")]
        public async Task<IActionResult> GetMonthlyTracking([FromQuery] long? employeeId, [FromQuery] int? year, [FromQuery] int? month)
        {
            var userId = employeeId ?? long.Parse(User.Claims.FirstOrDefault(c => c.Type == "id")?.Value ?? "0");
            var targetYear = year ?? DateTime.Today.Year;
            var targetMonth = month ?? DateTime.Today.Month;

            var tracking = await _activityService.GetMonthlyTrackingAsync(userId, targetYear, targetMonth);
            return Ok(tracking);
        }

        [HttpGet("statistics")]
        public async Task<IActionResult> GetActivityStatistics(
            [FromQuery] long? employeeId,
            [FromQuery] string? startDate,
            [FromQuery] string? endDate)
        {
            DateTime? start = null, end = null;
            if (!string.IsNullOrEmpty(startDate)) start = DateTime.Parse(startDate);
            if (!string.IsNullOrEmpty(endDate)) end = DateTime.Parse(endDate);

            var stats = await _activityService.GetActivityStatisticsAsync(employeeId, start, end);
            return Ok(stats);
        }

        [HttpGet("team-dashboard")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> GetTeamDashboard(
            [FromQuery] string startDate,
            [FromQuery] string endDate,
            [FromQuery] long? managerId)
        {
            if (!DateTime.TryParse(startDate, out var start) || !DateTime.TryParse(endDate, out var end))
                return BadRequest(new { error = "Formato de fecha inválido" });

            // Si no se proporciona managerId, usar el del usuario logueado si es manager
            var userRole = User.Claims.FirstOrDefault(c => c.Type == System.Security.Claims.ClaimTypes.Role)?.Value;
            if (!managerId.HasValue && userRole == "manager")
            {
                managerId = long.Parse(User.Claims.FirstOrDefault(c => c.Type == "id")?.Value ?? "0");
            }

            var dashboard = await _activityService.GetTeamDashboardAsync(managerId, start, end);
            return Ok(dashboard);
        }

        [HttpPost]
        public async Task<IActionResult> CreateActivity([FromBody] Activity activity)
        {
            if (activity == null)
                return BadRequest(new { error = "Datos de actividad no pueden ser nulos" });

            if (string.IsNullOrEmpty(activity.Title))
                return BadRequest(new { error = "El título de la actividad es requerido" });

            var userId = User.Claims.FirstOrDefault(c => c.Type == "id")?.Value;
            var userRole = User.Claims.FirstOrDefault(c => c.Type == System.Security.Claims.ClaimTypes.Role)?.Value;

            // Si no es superusuario, la actividad es del usuario actual
            if (userRole != "superusuario" && activity.EmployeeId == 0)
            {
                activity.EmployeeId = long.Parse(userId ?? "0");
            }

            var created = await _activityService.CreateActivityAsync(activity);
            return Created($"/api/activities/{created.Id}", MapActivity(created));
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateActivity(long id, [FromBody] Activity activity)
        {
            var existing = await _activityService.GetActivityByIdAsync(id);
            if (existing == null)
                return NotFound(new { error = "Actividad no encontrada" });

            var userId = User.Claims.FirstOrDefault(c => c.Type == "id")?.Value;
            var userRole = User.Claims.FirstOrDefault(c => c.Type == System.Security.Claims.ClaimTypes.Role)?.Value;

            // Verificar permisos
            if (userRole != "superusuario" && userRole != "manager" && existing.EmployeeId != long.Parse(userId ?? "0"))
                return Forbid();

            existing.Title = activity.Title;
            existing.Description = activity.Description;
            existing.ProjectId = activity.ProjectId;
            existing.ActivityType = activity.ActivityType;
            existing.ScheduledDate = activity.ScheduledDate;
            existing.DueDate = activity.DueDate;
            existing.EstimatedHours = activity.EstimatedHours;
            existing.ActualHours = activity.ActualHours;
            existing.Status = activity.Status;
            existing.Priority = activity.Priority;
            existing.Comments = activity.Comments;

            var updated = await _activityService.UpdateActivityAsync(existing);
            return Ok(MapActivity(updated));
        }

        [HttpPatch("{id}/status")]
        public async Task<IActionResult> UpdateActivityStatus(long id, [FromBody] StatusUpdateRequest request)
        {
            var existing = await _activityService.GetActivityByIdAsync(id);
            if (existing == null)
                return NotFound(new { error = "Actividad no encontrada" });

            existing.Status = request.Status;
            if (request.ActualHours.HasValue)
                existing.ActualHours = request.ActualHours.Value;

            var updated = await _activityService.UpdateActivityAsync(existing);
            return Ok(MapActivity(updated));
        }

        [HttpPatch("{id}/hours")]
        public async Task<IActionResult> LogHours(long id, [FromBody] HoursLogRequest request)
        {
            var existing = await _activityService.GetActivityByIdAsync(id);
            if (existing == null)
                return NotFound(new { error = "Actividad no encontrada" });

            existing.ActualHours += request.Hours;
            if (!string.IsNullOrEmpty(request.Comments))
                existing.Comments = string.IsNullOrEmpty(existing.Comments)
                    ? request.Comments
                    : $"{existing.Comments}\n[{DateTime.Now:yyyy-MM-dd HH:mm}] {request.Comments}";

            var updated = await _activityService.UpdateActivityAsync(existing);
            return Ok(MapActivity(updated));
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteActivity(long id)
        {
            var existing = await _activityService.GetActivityByIdAsync(id);
            if (existing == null)
                return NotFound(new { error = "Actividad no encontrada" });

            var userId = User.Claims.FirstOrDefault(c => c.Type == "id")?.Value;
            var userRole = User.Claims.FirstOrDefault(c => c.Type == System.Security.Claims.ClaimTypes.Role)?.Value;

            // Verificar permisos
            if (userRole != "superusuario" && existing.EmployeeId != long.Parse(userId ?? "0"))
                return Forbid();

            var deleted = await _activityService.DeleteActivityAsync(id);
            if (!deleted)
                return NotFound(new { error = "Actividad no encontrada" });

            return Ok(new { message = "Actividad eliminada exitosamente" });
        }

        private static DateTime GetStartOfWeek(DateTime date)
        {
            int diff = (7 + (date.DayOfWeek - DayOfWeek.Monday)) % 7;
            return date.AddDays(-diff).Date;
        }

        private static object MapActivity(Activity a)
        {
            return new
            {
                id = a.Id,
                title = a.Title,
                description = a.Description,
                employeeId = a.EmployeeId,
                employeeName = a.Employee?.name,
                projectId = a.ProjectId,
                projectName = a.Project?.Name,
                activityType = a.ActivityType,
                scheduledDate = a.ScheduledDate.ToString("yyyy-MM-dd"),
                dueDate = a.DueDate?.ToString("yyyy-MM-dd"),
                completedDate = a.CompletedDate?.ToString("yyyy-MM-dd"),
                estimatedHours = a.EstimatedHours,
                actualHours = a.ActualHours,
                status = a.Status,
                priority = a.Priority,
                comments = a.Comments,
                daysRemaining = a.DaysRemaining,
                isOverdue = a.IsOverdue,
                createdAt = a.CreatedAt,
                updatedAt = a.UpdatedAt
            };
        }

        private static IEnumerable<object> MapActivities(IEnumerable<Activity> activities)
        {
            return activities.Select(MapActivity);
        }
    }

    public class StatusUpdateRequest
    {
        public string Status { get; set; } = string.Empty;
        public double? ActualHours { get; set; }
    }

    public class HoursLogRequest
    {
        public double Hours { get; set; }
        public string? Comments { get; set; }
    }
}
