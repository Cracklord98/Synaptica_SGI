using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("marketing_campaigns")]
    public class MarketingCampaign
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Name { get; set; } = string.Empty;

        [MaxLength(1000)]
        public string? Description { get; set; }

        [Column("channel_id")]
        public long? ChannelId { get; set; }

        [ForeignKey("ChannelId")]
        public MarketingChannel? Channel { get; set; }

        [Required]
        [MaxLength(50)]
        public string Status { get; set; } = "draft"; // draft, active, paused, completed, cancelled

        [Column("start_date")]
        public DateTime? StartDate { get; set; }

        [Column("end_date")]
        public DateTime? EndDate { get; set; }

        [Column("budget")]
        public double Budget { get; set; } = 0;

        [Column("actual_spend")]
        public double ActualSpend { get; set; } = 0;

        [Column("target_leads")]
        public int TargetLeads { get; set; } = 0;

        [Column("actual_leads")]
        public int ActualLeads { get; set; } = 0;

        [Column("conversion_rate")]
        public double ConversionRate { get; set; } = 0;

        [MaxLength(500)]
        public string? Notes { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("updated_at")]
        public DateTime? UpdatedAt { get; set; }
    }
}
