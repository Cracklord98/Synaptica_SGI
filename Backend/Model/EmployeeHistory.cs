using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("employee_histories")]
    public class EmployeeHistory
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Column("employee_id")]
        public long EmployeeId { get; set; }

        [ForeignKey("EmployeeId")]
        public Employee? Employee { get; set; }

        public DateTime StartDate { get; set; }
        
        public DateTime? EndDate { get; set; }

        [MaxLength(50)]
        public string? Position { get; set; }

        [MaxLength(100)]
        public string? Department { get; set; }

        [Range(0, double.MaxValue)]
        public double? Salary { get; set; }

        [MaxLength(255)]
        public string? ChangeReason { get; set; } // Promoción, Ajuste Salarial, Traslado, etc.

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
