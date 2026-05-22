using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("employees")]
    public class Employee
    {
        [Key]
        [Column("id")]
        public long id { get; set; }

        [ForeignKey("id")]
        public User? User { get; set; }

        [Required]
        [MaxLength(100)]
        public string name { get; set; } = string.Empty;

        [MaxLength(50)]
        public string? position { get; set; }

        [MaxLength(100)]
        public string? department { get; set; }

        [Range(0, double.MaxValue, ErrorMessage = "El salario debe ser un valor positivo.")]
        public double? salary { get; set; }

        public DateTime? joining_date { get; set; }

        [MaxLength(20)]
        public string? performance { get; set; } // low, medium, high

        [MaxLength(20)]
        public string? potential { get; set; } // low, medium, high

        [MaxLength(100)]
        public string? bank_name { get; set; }

        [MaxLength(50)]
        public string? account_number { get; set; }

        [Column("manager_id")]
        public long? manager_id { get; set; }

        [ForeignKey("manager_id")]
        public Manager? manager { get; set; }

        // Las métricas analíticas (Performance, Potential, Scores, RiskLevel, Strengths, Opportunities)
        // se movieron a PerformanceEvaluation para llevar historial anual de las competencias.
        
        [MaxLength(150)]
        public string? Email { get; set; }

    }
}
