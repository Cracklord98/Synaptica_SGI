using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("performance_evaluations")]
    public class PerformanceEvaluation
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Column("employee_id")]
        public long EmployeeId { get; set; }

        [ForeignKey("EmployeeId")]
        public Employee? Employee { get; set; }

        [Column("evaluator_id")]
        public long EvaluatorId { get; set; }

        [ForeignKey("EvaluatorId")]
        public User? Evaluator { get; set; }

        public DateTime EvaluationDate { get; set; } = DateTime.UtcNow;

        [MaxLength(50)]
        public string? Period { get; set; } // Q1, Q2, Annual 2026, etc.

        // 9-Box Matrix
        [MaxLength(20)]
        public string? Performance { get; set; } // low, medium, high

        [MaxLength(20)]
        public string? Potential { get; set; } // low, medium, high

        // 360 Degree / Spider Chart Scores
        [Range(0, 100)]
        public int TechnicalSkillScore { get; set; } = 0;

        [Range(0, 100)]
        public int SoftSkillScore { get; set; } = 0;

        [Range(0, 100)]
        public int LeadershipScore { get; set; } = 0;

        [Range(0, 100)]
        public int EngagementScore { get; set; } = 0;

        [MaxLength(1000)]
        public string? Strengths { get; set; }

        [MaxLength(1000)]
        public string? Opportunities { get; set; }

        [MaxLength(20)]
        public string? RiskLevel { get; set; } // low, medium, high (Fuga)

        [MaxLength(2000)]
        public string? Comments { get; set; }
    }
}
