using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("disabilities")]
    public class Disability
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [Column("employee_id")]
        public long EmployeeId { get; set; }

        [Required]
        [Column("type")]
        [StringLength(50)]
        public string Type { get; set; } = string.Empty; // EnfermedadGeneral, AccidenteLaboral, Maternidad, Paternidad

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
        [Column("status")]
        [StringLength(20)]
        public string Status { get; set; } = "Active"; // Active, Completed, Pending

        [Required]
        [Column("entity")]
        [StringLength(100)]
        public string Entity { get; set; } = string.Empty; // EPS/ARL name

        [Required]
        [Column("diagnosis")]
        [StringLength(500)]
        public string Diagnosis { get; set; } = string.Empty;

        [Column("certificate_path")]
        [StringLength(500)]
        public string? CertificatePath { get; set; }

        [Required]
        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("updated_at")]
        public DateTime? UpdatedAt { get; set; }

        // Navigation properties
        [ForeignKey("EmployeeId")]
        public virtual Employee? Employee { get; set; }
    }
}
