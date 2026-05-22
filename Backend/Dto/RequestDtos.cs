using System;
using System.ComponentModel.DataAnnotations;

namespace Synaptica.API.Dto
{
    /// <summary>
    /// DTO for login requests.
    /// Extracted from AuthController inline class.
    /// </summary>
    public class LoginRequest
    {
        [Required(ErrorMessage = "El correo electrónico es requerido.")]
        [EmailAddress(ErrorMessage = "El formato del correo electrónico es inválido.")]
        public required string Email { get; set; }

        [Required(ErrorMessage = "La contraseña es requerida.")]
        [MinLength(6, ErrorMessage = "La contraseña debe tener al menos 6 caracteres.")]
        public required string Password { get; set; }
    }

    /// <summary>
    /// DTO for extra hour calculation requests.
    /// Extracted from ExtraHourController inline class.
    /// </summary>
    public class ExtraHourCalculationRequest
    {
        [Required(ErrorMessage = "La fecha es requerida.")]
        public DateTime Date { get; set; }

        [Required(ErrorMessage = "La hora de inicio es requerida.")]
        public TimeSpan StartTime { get; set; }

        [Required(ErrorMessage = "La hora de fin es requerida.")]
        public TimeSpan EndTime { get; set; }

        [Required(ErrorMessage = "El ID del empleado es requerido.")]
        [Range(1, long.MaxValue, ErrorMessage = "El ID del empleado debe ser positivo.")]
        public long? EmployeeId { get; set; }
    }

    /// <summary>
    /// DTO for creating extra hour records.
    /// Used instead of accepting the raw ExtraHour model in the controller.
    /// </summary>
    public class CreateExtraHourRequest
    {
        [Required(ErrorMessage = "El ID del empleado es requerido.")]
        [Range(1, long.MaxValue, ErrorMessage = "El ID del empleado debe ser positivo.")]
        public long EmployeeId { get; set; }

        [Required(ErrorMessage = "La fecha es requerida.")]
        public DateTime Date { get; set; }

        [Required(ErrorMessage = "La hora de inicio es requerida.")]
        public TimeSpan StartTime { get; set; }

        [Required(ErrorMessage = "La hora de fin es requerida.")]
        public TimeSpan EndTime { get; set; }

        [StringLength(500, ErrorMessage = "Las observaciones no pueden exceder los 500 caracteres.")]
        public string? Observations { get; set; }
    }

    /// <summary>
    /// DTO for updating extra hour records.
    /// </summary>
    public class UpdateExtraHourRequest
    {
        [Range(0, 24, ErrorMessage = "Las horas diurnas deben estar entre 0 y 24.")]
        public double Diurnal { get; set; }

        [Range(0, 24, ErrorMessage = "Las horas nocturnas deben estar entre 0 y 24.")]
        public double Nocturnal { get; set; }

        [Range(0, 24, ErrorMessage = "Las horas diurnas festivas deben estar entre 0 y 24.")]
        public double DiurnalHoliday { get; set; }

        [Range(0, 24, ErrorMessage = "Las horas nocturnas festivas deben estar entre 0 y 24.")]
        public double NocturnalHoliday { get; set; }

        [Required(ErrorMessage = "La fecha es requerida.")]
        public DateTime Date { get; set; }

        [StringLength(500, ErrorMessage = "Las observaciones no pueden exceder los 500 caracteres.")]
        public string? Observations { get; set; }
    }

    /// <summary>
    /// DTO for activity status update requests.
    /// Extracted from ActivityController inline class.
    /// </summary>
    public class StatusUpdateRequest
    {
        [Required(ErrorMessage = "El estado es requerido.")]
        [StringLength(100, ErrorMessage = "El estado no puede exceder los 100 caracteres.")]
        public string Status { get; set; } = string.Empty;

        [Range(0, 1000, ErrorMessage = "Las horas reales deben estar entre 0 y 1000.")]
        public double? ActualHours { get; set; }
    }

    /// <summary>
    /// DTO for activity hours log requests.
    /// Extracted from ActivityController inline class.
    /// </summary>
    public class HoursLogRequest
    {
        [Range(0.01, 24, ErrorMessage = "Las horas registradas deben estar entre 0.01 y 24.")]
        public double Hours { get; set; }

        [StringLength(500, ErrorMessage = "Los comentarios no pueden exceder los 500 caracteres.")]
        public string? Comments { get; set; }
    }

    /// <summary>
    /// DTO for vacation/compensation approval requests.
    /// Extracted from VacationController inline class.
    /// </summary>
    public class ApprovalRequest
    {
        [Required(ErrorMessage = "El aprobador es requerido.")]
        [Range(1, long.MaxValue, ErrorMessage = "El ID del aprobador debe ser positivo.")]
        public long ApprovedBy { get; set; }
    }

    /// <summary>
    /// DTO for vacation/compensation rejection requests.
    /// Extracted from VacationController inline class.
    /// </summary>
    public class RejectionRequest
    {
        [Required(ErrorMessage = "El rechazador es requerido.")]
        [Range(1, long.MaxValue, ErrorMessage = "El ID del rechazador debe ser positivo.")]
        public long RejectedBy { get; set; }

        [Required(ErrorMessage = "El motivo del rechazo es requerido.")]
        [StringLength(500, ErrorMessage = "El motivo no puede exceder los 500 caracteres.")]
        public string Reason { get; set; } = string.Empty;
    }

    /// <summary>
    /// DTO for creating activities. Used instead of accepting the raw Activity model.
    /// </summary>
    public class CreateActivityRequest
    {
        [Required(ErrorMessage = "El título de la actividad es requerido.")]
        [StringLength(200, ErrorMessage = "El título no puede exceder los 200 caracteres.")]
        public string Title { get; set; } = string.Empty;

        [StringLength(2000, ErrorMessage = "La descripción no puede exceder los 2000 caracteres.")]
        public string? Description { get; set; }

        [Range(1, long.MaxValue, ErrorMessage = "El ID del empleado debe ser positivo.")]
        public long? EmployeeId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "El ID del proyecto debe ser positivo.")]
        public int? ProjectId { get; set; }

        [StringLength(50, ErrorMessage = "El tipo de actividad no puede exceder los 50 caracteres.")]
        public string? Type { get; set; }

        [StringLength(50, ErrorMessage = "El estado de la actividad no puede exceder los 50 caracteres.")]
        public string? Status { get; set; }

        [StringLength(50, ErrorMessage = "La prioridad de la actividad no puede exceder los 50 caracteres.")]
        public string? Priority { get; set; }

        public DateTime? ScheduledDate { get; set; }
        public DateTime? DueDate { get; set; }

        [Range(0, 1000, ErrorMessage = "Las horas estimadas deben estar entre 0 y 1000.")]
        public double EstimatedHours { get; set; }
    }

    /// <summary>
    /// DTO for creating projects. Used instead of accepting the raw Project model.
    /// </summary>
    public class CreateProjectRequest
    {
        [Required(ErrorMessage = "El nombre del proyecto es requerido.")]
        [StringLength(200, ErrorMessage = "El nombre del proyecto no puede exceder los 200 caracteres.")]
        public string Name { get; set; } = string.Empty;

        [StringLength(2000, ErrorMessage = "La descripción no puede exceder los 2000 caracteres.")]
        public string? Description { get; set; }

        [StringLength(200, ErrorMessage = "El nombre del cliente no puede exceder los 200 caracteres.")]
        public string? ClientName { get; set; }

        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }

        [StringLength(50, ErrorMessage = "El estado del proyecto no puede exceder los 50 caracteres.")]
        public string? Status { get; set; }

        [Range(0, 10000, ErrorMessage = "Las horas presupuestadas deben estar entre 0 y 10000.")]
        public double? BudgetHours { get; set; }
    }

    /// <summary>
    /// DTO for creating project assignments.
    /// </summary>
    public class CreateProjectAssignmentRequest
    {
        [Required(ErrorMessage = "El ID del proyecto es requerido.")]
        [Range(1, int.MaxValue, ErrorMessage = "El ID del proyecto debe ser positivo.")]
        public int ProjectId { get; set; }

        [Required(ErrorMessage = "El ID del empleado es requerido.")]
        [Range(1, long.MaxValue, ErrorMessage = "El ID del empleado debe ser positivo.")]
        public long EmployeeId { get; set; }

        [StringLength(100, ErrorMessage = "El rol del empleado no puede exceder los 100 caracteres.")]
        public string? Role { get; set; }

        [Range(0, 1000, ErrorMessage = "Las horas asignadas deben estar entre 0 y 1000.")]
        public double? AssignedHours { get; set; }

        public bool IsActive { get; set; } = true;
    }
}
