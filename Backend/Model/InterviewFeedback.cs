using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("interview_feedbacks")]
    public class InterviewFeedback
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Column("application_id")]
        public long ApplicationId { get; set; }

        [ForeignKey("ApplicationId")]
        public JobApplication? Application { get; set; }

        [Column("interviewer_id")]
        public long InterviewerId { get; set; }

        [ForeignKey("InterviewerId")]
        public User? Interviewer { get; set; }

        public double Score { get; set; } // 1-5

        [MaxLength(2000)]
        public string? Comments { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
