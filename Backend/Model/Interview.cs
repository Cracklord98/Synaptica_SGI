using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("interviews")]
    public class Interview
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Column("application_id")]
        public long ApplicationId { get; set; }

        [ForeignKey("ApplicationId")]
        public JobApplication? Application { get; set; }

        public DateTime ScheduledAt { get; set; }

        public int DurationMinutes { get; set; } = 60;

        [Column("interviewer_id")]
        public long InterviewerId { get; set; }

        [ForeignKey("InterviewerId")]
        public User? Interviewer { get; set; }

        [MaxLength(50)]
        public string Type { get; set; } = "Técnica"; // Técnica, RH, Gerencial, Prueba

        [MaxLength(50)]
        public string Status { get; set; } = "Agendada"; // Agendada, Completada, Cancelada, No Show

        [MaxLength(2000)]
        public string? MeetingLink { get; set; }
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
