using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("notifications")]
    public class Notification
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [Column("user_id")]
        public long UserId { get; set; }

        [ForeignKey("UserId")]
        public User? User { get; set; }

        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        [MaxLength(1000)]
        public string? Message { get; set; }

        [Required]
        [MaxLength(50)]
        public string Type { get; set; } = "info"; // info, warning, success, error, approval

        [MaxLength(50)]
        public string? Category { get; set; } // hr, marketing, project, payroll, system

        [Column("is_read")]
        public bool IsRead { get; set; } = false;

        [MaxLength(500)]
        public string? ActionUrl { get; set; } // Optional deep-link to related page

        [Column("related_entity_type")]
        [MaxLength(50)]
        public string? RelatedEntityType { get; set; } // VacationRequest, Project, etc.

        [Column("related_entity_id")]
        public long? RelatedEntityId { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("read_at")]
        public DateTime? ReadAt { get; set; }
    }
}
