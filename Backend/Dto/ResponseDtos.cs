namespace Synaptica.API.Dto
{
    /// <summary>
    /// Standardized response DTO for extra hour records with employee details.
    /// Replaces the 4x duplicated inline anonymous object mapping in ExtraHourController.
    /// </summary>
    public class ExtraHourResponse
    {
        public long Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Position { get; set; }
        public double? Salary { get; set; }
        public ManagerInfo Manager { get; set; } = new();
        public int Registry { get; set; }
        public double Diurnal { get; set; }
        public double Nocturnal { get; set; }
        public double DiurnalHoliday { get; set; }
        public double NocturnalHoliday { get; set; }
        public double ExtraHours { get; set; }
        public double DiurnalAmount { get; set; }
        public double NocturnalAmount { get; set; }
        public double DiurnalHolidayAmount { get; set; }
        public double NocturnalHolidayAmount { get; set; }
        public double TotalAmount { get; set; }
        public string Date { get; set; } = string.Empty;
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }
        public bool Approved { get; set; }
        public long? ApprovedByManagerId { get; set; }
        public string ApprovedByManagerName { get; set; } = "No aprobado";
        public string? Observations { get; set; }
    }

    public class ManagerInfo
    {
        public string Name { get; set; } = "Sin asignar";
    }

    /// <summary>
    /// Standardized response DTO for project statistics.
    /// Replaces anonymous object returned by ProjectService.
    /// </summary>
    public class ProjectStatisticsResponse
    {
        public int TotalActivities { get; set; }
        public int CompletedActivities { get; set; }
        public int InProgressActivities { get; set; }
        public int PendingActivities { get; set; }
        public double TotalEstimatedHours { get; set; }
        public double TotalActualHours { get; set; }
        public double CompletionPercentage { get; set; }
    }
}
