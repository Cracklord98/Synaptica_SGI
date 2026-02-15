using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("prospects")]
    public class Prospect
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Company { get; set; } = string.Empty;

        [MaxLength(100)]
        public string? ContactName { get; set; }

        [MaxLength(100)]
        public string? Email { get; set; }

        [MaxLength(20)]
        public string? Phone { get; set; }

        [MaxLength(50)]
        public string? Channel { get; set; } // LinkedIn, Google Ads, Referido, etc.

        [MaxLength(50)]
        public string Stage { get; set; } = "Contacto inicial"; // Contacto inicial, Propuesta, Negociación, Cerrado ganado, Cerrado perdido

        public double ExpectedValue { get; set; } = 0;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? LastContactDate { get; set; }

        [MaxLength(2000)]
        public string? Notes { get; set; }
    }
}
