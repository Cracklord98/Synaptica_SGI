using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("interaction_logs")]
    public class InteractionLog
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Column("prospect_id")]
        public long ProspectId { get; set; }

        [ForeignKey("ProspectId")]
        public Prospect? Prospect { get; set; }

        [Required]
        [MaxLength(50)]
        public string InteractionType { get; set; } = "Llamada"; // Llamada, Correo, Reunión, WhatsApp

        [MaxLength(1000)]
        public string? Summary { get; set; }

        public DateTime InteractionDate { get; set; } = DateTime.UtcNow;

        [Column("user_id")]
        public long UserId { get; set; }

        [ForeignKey("UserId")]
        public User? User { get; set; }
    }
}
