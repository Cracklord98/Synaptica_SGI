using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Synaptica.API.Model
{
    [Table("extra_hours")]
    public class ExtraHour
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int registry { get; set; }

        public long id { get; set; }
        public DateTime date { get; set; }
        public TimeSpan startTime { get; set; }
        public TimeSpan endTime { get; set; }


        public double diurnal { get; set; }
        public double nocturnal { get; set; }
        public double diurnalHoliday { get; set; }
        public double nocturnalHoliday { get; set; }
        public double extraHours { get; set; }

        // Montos calculados
        public double diurnalAmount { get; set; }
        public double nocturnalAmount { get; set; }
        public double diurnalHolidayAmount { get; set; }
        public double nocturnalHolidayAmount { get; set; }
        public double totalAmount { get; set; }

        public string? observations { get; set; }

        [Required]
        public bool approved { get; set; } = false;

        [Column("approved_by_manager_id")]
        public long? ApprovedByManagerId { get; set; }

        [ForeignKey("id")]
        public Employee? employee { get; set; }

        [ForeignKey("ApprovedByManagerId")]
        public Manager? ApprovedByManager { get; set; }

        [Column("project_id")]
        public long? ProjectId { get; set; }

        [ForeignKey("ProjectId")]
        public Project? Project { get; set; }
    }
}
