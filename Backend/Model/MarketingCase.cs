using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("marketing_cases")]
    public class MarketingCase
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Client { get; set; } = string.Empty;

        [MaxLength(100)]
        public string? Industry { get; set; }

        [MaxLength(1000)]
        public string? Challenge { get; set; }

        [MaxLength(1000)]
        public string? Solution { get; set; }

        [MaxLength(1000)]
        public string? Results { get; set; }

        [MaxLength(1000)]
        public string? Testimonial { get; set; }

        public double ProjectValue { get; set; } = 0;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
