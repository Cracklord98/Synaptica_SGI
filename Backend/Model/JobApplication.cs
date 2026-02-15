using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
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
        public string Status { get; set; } = "Postulación";

        public DateTime AppliedAt { get; set; } = DateTime.UtcNow;

        [MaxLength(1000)]
        public string? Notes { get; set; }
    }
}
