namespace Synaptica.API.Dto
{
    /// <summary>
    /// DTO for login requests.
    /// Extracted from AuthController inline class.
    /// </summary>
    public class LoginRequest
    {
        public required string Email { get; set; }
        public required string Password { get; set; }
    }

    /// <summary>
    /// DTO for extra hour calculation requests.
    /// Extracted from ExtraHourController inline class.
    /// </summary>
    public class ExtraHourCalculationRequest
    {
        public DateTime Date { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }
        public long? EmployeeId { get; set; }
    }

    /// <summary>
    /// DTO for creating extra hour records.
    /// Used instead of accepting the raw ExtraHour model in the controller.
    /// </summary>
    public class CreateExtraHourRequest
    {
        public long EmployeeId { get; set; }
        public DateTime Date { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }
        public string? Observations { get; set; }
    }

    /// <summary>
    /// DTO for updating extra hour records.
    /// </summary>
    public class UpdateExtraHourRequest
    {
        public double Diurnal { get; set; }
        public double Nocturnal { get; set; }
        public double DiurnalHoliday { get; set; }
        public double NocturnalHoliday { get; set; }
        public DateTime Date { get; set; }
        public string? Observations { get; set; }
    }

    /// <summary>
    /// DTO for activity status update requests.
    /// Extracted from ActivityController inline class.
    /// </summary>
    public class StatusUpdateRequest
    {
        public string Status { get; set; } = string.Empty;
        public double? ActualHours { get; set; }
    }

    /// <summary>
    /// DTO for activity hours log requests.
    /// Extracted from ActivityController inline class.
    /// </summary>
    public class HoursLogRequest
    {
        public double Hours { get; set; }
        public string? Comments { get; set; }
    }

    /// <summary>
    /// DTO for vacation/compensation approval requests.
    /// Extracted from VacationController inline class.
    /// </summary>
    public class ApprovalRequest
    {
        public long ApprovedBy { get; set; }
    }

    /// <summary>
    /// DTO for vacation/compensation rejection requests.
    /// Extracted from VacationController inline class.
    /// </summary>
    public class RejectionRequest
    {
        public long RejectedBy { get; set; }
        public string Reason { get; set; } = string.Empty;
    }

    /// <summary>
    /// DTO for creating activities. Used instead of accepting the raw Activity model.
    /// </summary>
    public class CreateActivityRequest
    {
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public long? EmployeeId { get; set; }
        public int? ProjectId { get; set; }
        public string? Type { get; set; }
        public string? Status { get; set; }
        public string? Priority { get; set; }
        public DateTime? ScheduledDate { get; set; }
        public DateTime? DueDate { get; set; }
        public double EstimatedHours { get; set; }
    }

    /// <summary>
    /// DTO for creating projects. Used instead of accepting the raw Project model.
    /// </summary>
    public class CreateProjectRequest
    {
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string? ClientName { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public string? Status { get; set; }
        public double? BudgetHours { get; set; }
    }

    /// <summary>
    /// DTO for creating project assignments.
    /// </summary>
    public class CreateProjectAssignmentRequest
    {
        public int ProjectId { get; set; }
        public long EmployeeId { get; set; }
        public string? Role { get; set; }
        public double? AssignedHours { get; set; }
        public bool IsActive { get; set; } = true;
    }
}
