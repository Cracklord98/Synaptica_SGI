using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("vacancies")]
    public class Vacancy
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Title { get; set; } = string.Empty;

        [MaxLength(100)]
        public string Department { get; set; } = string.Empty;

        [MaxLength(100)]
        public string Location { get; set; } = string.Empty;

        [MaxLength(50)]
        public string Type { get; set; } = "Tiempo Completo";

        public double? SalaryMin { get; set; }
        public double? SalaryMax { get; set; }

        [MaxLength(20)]
        public string Status { get; set; } = "open"; // open, in-process, closed

        [MaxLength(20)]
        public string Priority { get; set; } = "medium"; // low, medium, high

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [MaxLength(2000)]
        public string? Description { get; set; }

        [MaxLength(4000)]
        public string? Requirements { get; set; } // JSON array of strings

        [MaxLength(4000)]
        public string? Responsibilities { get; set; } // JSON array of strings

        [MaxLength(2000)]
        public string? Benefits { get; set; } // JSON array of strings

        [MaxLength(2000)]
        public string? Skills { get; set; } // JSON array of strings (technical skills)

        public int? ExperienceYears { get; set; }

        [MaxLength(100)]
        public string? EducationLevel { get; set; }

        [Column("hiring_manager_id")]
        public long? HiringManagerId { get; set; }

        [ForeignKey("HiringManagerId")]
        public Employee? HiringManager { get; set; }
    }
}
