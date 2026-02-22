using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("documents")]
    public class Document
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string FileName { get; set; } = string.Empty;

        [MaxLength(100)]
        public string? ContentType { get; set; } // application/pdf, image/png, etc.

        [MaxLength(500)]
        public string? FilePath { get; set; } // Relative or absolute path

        [Column("file_size")]
        public long? FileSize { get; set; } // Size in bytes

        [Required]
        [MaxLength(50)]
        public string Category { get; set; } = "general"; // resume, certificate, contract, medical, other

        [Column("related_entity_type")]
        [MaxLength(50)]
        public string? RelatedEntityType { get; set; } // Candidate, Disability, Employee, etc.

        [Column("related_entity_id")]
        public long? RelatedEntityId { get; set; }

        [Column("uploaded_by")]
        public long UploadedBy { get; set; }

        [ForeignKey("UploadedBy")]
        public User? Uploader { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
