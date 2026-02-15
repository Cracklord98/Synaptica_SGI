using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("candidates")]
    public class Candidate
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string Email { get; set; } = string.Empty;

        [MaxLength(20)]
        public string? Phone { get; set; }

        [MaxLength(100)]
        public string? Position { get; set; }

        [MaxLength(50)]
        public string Stage { get; set; } = "Postulación"; // Postulación, Entrevista RRHH, Prueba técnica, Entrevista técnica, Oferta, Contratado, Rechazado

        public double Rating { get; set; } = 0;

        [MaxLength(100)]
        public string? Source { get; set; } // LinkedIn, Referido, etc.

        public DateTime AppliedAt { get; set; } = DateTime.UtcNow;

        [MaxLength(1000)]
        public string? Notes { get; set; }

        [Column("vacancy_id")]
        public long? VacancyId { get; set; }

        [ForeignKey("VacancyId")]
        public Vacancy? Vacancy { get; set; }
    }
}
