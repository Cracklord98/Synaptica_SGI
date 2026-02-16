using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("vacation_requests")]
    public class VacationRequest
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [Column("employee_id")]
        public long EmployeeId { get; set; }

        [Required]
        [Column("start_date")]
        public DateTime StartDate { get; set; }

        [Required]
        [Column("end_date")]
        public DateTime EndDate { get; set; }

        [Required]
        [Column("days")]
        public int Days { get; set; }

        [Required]
        [Column("type")]
        [StringLength(50)]
        public string Type { get; set; } = "ordinarias"; // ordinarias, anticipadas, colectivas

        [Required]
        [Column("status")]
        [StringLength(20)]
        public string Status { get; set; } = "pending"; // pending, approved, rejected

        [Column("notes")]
        [StringLength(1000)]
        public string? Notes { get; set; }

        [Column("approved_by")]
        public long? ApprovedBy { get; set; }

        [Column("approved_at")]
        public DateTime? ApprovedAt { get; set; }

        [Column("rejection_reason")]
        [StringLength(500)]
        public string? RejectionReason { get; set; }

        [Required]
        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("updated_at")]
        public DateTime? UpdatedAt { get; set; }

        // Navigation properties
        [ForeignKey("EmployeeId")]
        public virtual Employee? Employee { get; set; }

        [ForeignKey("ApprovedBy")]
        public virtual Employee? Approver { get; set; }
    }
}
