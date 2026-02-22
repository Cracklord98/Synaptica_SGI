using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("audit_logs")]
    public class AuditLog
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
        [MaxLength(50)]
        public string Action { get; set; } = string.Empty; // Create, Update, Delete, Approve, Reject

        [Required]
        [MaxLength(100)]
        public string EntityType { get; set; } = string.Empty; // Project, Candidate, VacationRequest, etc.

        [Required]
        [Column("entity_id")]
        public long EntityId { get; set; }

        [MaxLength(200)]
        public string? EntityName { get; set; } // Human-readable name of the entity

        [Column("old_values", TypeName = "text")]
        public string? OldValues { get; set; } // JSON of previous values

        [Column("new_values", TypeName = "text")]
        public string? NewValues { get; set; } // JSON of new values

        [MaxLength(100)]
        public string? IpAddress { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
