using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("activities")]
    public class Activity
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [MaxLength(300)]
        [Column("title")]
        public string Title { get; set; } = string.Empty;

        [MaxLength(1000)]
        [Column("description")]
        public string? Description { get; set; }

        [Required]
        [Column("employee_id")]
        public long EmployeeId { get; set; }

        [Column("project_id")]
        public long? ProjectId { get; set; }

        [Required]
        [MaxLength(50)]
        [Column("activity_type")]
        public string ActivityType { get; set; } = "project"; // project, personal, meeting, training, support, other

        [Required]
        [Column("scheduled_date")]
        public DateTime ScheduledDate { get; set; }

        [Column("due_date")]
        public DateTime? DueDate { get; set; }

        [Column("completed_date")]
        public DateTime? CompletedDate { get; set; }

        [Required]
        [Column("estimated_hours")]
        public double EstimatedHours { get; set; }

        [Column("actual_hours")]
        public double ActualHours { get; set; } = 0;

        [Required]
        [MaxLength(50)]
        [Column("status")]
        public string Status { get; set; } = "pending"; // pending, in_progress, completed, cancelled, blocked

        [MaxLength(50)]
        [Column("priority")]
        public string Priority { get; set; } = "medium"; // low, medium, high, urgent

        [MaxLength(1000)]
        [Column("comments")]
        public string? Comments { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("updated_at")]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        [ForeignKey("EmployeeId")]
        public Employee? Employee { get; set; }

        [ForeignKey("ProjectId")]
        public Project? Project { get; set; }

        // Calculated property - Days remaining until due date
        [NotMapped]
        public int? DaysRemaining => DueDate.HasValue
            ? (int)(DueDate.Value.Date - DateTime.Today).TotalDays
            : null;

        [NotMapped]
        public bool IsOverdue => DueDate.HasValue && DateTime.Today > DueDate.Value.Date && Status != "completed";
    }
}
