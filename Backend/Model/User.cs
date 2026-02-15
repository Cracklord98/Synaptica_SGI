using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("users")]
    public class User
    {
        [Key]
        [Column("id")]
        public long id { get; set; }

        [Required, EmailAddress]
        [Column("email")]
        public string email { get; set; } = string.Empty;

        [Required]
        [Column("name")]
        public string name { get; set; } = string.Empty;

        [Required]
        [Column("password")]
        public string passwordHash { get; set; } = string.Empty;

        [Required]
        [Column("role")]
        public string role { get; set; } = string.Empty;

        [Required]
        [Column("username")]
        public string username { get; set; } = string.Empty;

        [Column("photo_url")]
        public string? PhotoUrl { get; set; }

        [Column("bio")]
        public string? Bio { get; set; }

        [Column("phrase")]
        public string? Phrase { get; set; }
    }
}
