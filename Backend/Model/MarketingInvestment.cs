using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("marketing_investments")]
    public class MarketingInvestment
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        public long ChannelId { get; set; }

        [ForeignKey("ChannelId")]
        public MarketingChannel? Channel { get; set; }

        public int Year { get; set; }

        public int Month { get; set; }

        public double Amount { get; set; } = 0;

        [MaxLength(500)]
        public string? Notes { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
