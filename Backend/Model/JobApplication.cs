using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("job_applications")]
    public class JobApplication
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Column("candidate_id")]
        public long CandidateId { get; set; }

        [ForeignKey("CandidateId")]
        public Candidate? Candidate { get; set; }

        [Column("vacancy_id")]
        public long VacancyId { get; set; }

        [ForeignKey("VacancyId")]
        public Vacancy? Vacancy { get; set; }

        [MaxLength(50)]
        public string Stage { get; set; } = "Postulación"; // Postulación, Entrevista RRHH, Prueba técnica, Entrevista técnica, Oferta, Contratado, Rechazado

        public double Rating { get; set; } = 0;

        [MaxLength(100)]
        public string? Source { get; set; } // LinkedIn, Referido, etc.

        public DateTime AppliedAt { get; set; } = DateTime.UtcNow;

        [MaxLength(2000)]
        public string? Notes { get; set; }

        // --- Campos AnalÍticos de Evaluación en el Proceso ---
        [Range(0, 100)]
        public int TechnicalScore { get; set; } = 0;

        [Range(0, 100)]
        public int SoftSkillsScore { get; set; } = 0;

        [Range(0, 100)]
        public int CulturalFitScore { get; set; } = 0;

        [Range(0, 100)]
        public int ProblemSolvingScore { get; set; } = 0;

        [MaxLength(1000)]
        public string? Strengths { get; set; } 

        [MaxLength(1000)]
        public string? Opportunities { get; set; }
    }
}
