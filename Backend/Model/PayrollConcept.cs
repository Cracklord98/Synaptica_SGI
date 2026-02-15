using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("payroll_concepts")]
    public class PayrollConcept
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty; // Salario, Salud, Pensión, Horas Extra, etc.

        [MaxLength(20)]
        public string Code { get; set; } = string.Empty; // e.g., "SAL", "HEA", "SS_SALUD"

        [MaxLength(20)]
        public string Type { get; set; } = "Devengo"; // Devengo, Deducción

        public bool IsFixed { get; set; } = true;

        public double DefaultValue { get; set; } = 0;
    }
}
