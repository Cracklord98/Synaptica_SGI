using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("estimations")]
    public class Estimation
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Column("project_name")]
        public string ProjectName { get; set; } = string.Empty;

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("total_ideal_hours")]
        public double TotalIdealHours { get; set; }

        [Column("total_adjusted_hours")]
        public double TotalAdjustedHours { get; set; }

        [Column("buffer_percentage")]
        public double BufferPercentage { get; set; }

        [Column("risk_level")]
        public string RiskLevel { get; set; } = string.Empty;

        [Column("confidence_level")]
        public double ConfidenceLevel { get; set; }

        [Column("raw_data_json", TypeName = "text")]
        public string RawDataJson { get; set; } = string.Empty;

        [Column("project_id")]
        public long? ProjectId { get; set; }

        [ForeignKey("ProjectId")]
        public Project? Project { get; set; }
    }
}
