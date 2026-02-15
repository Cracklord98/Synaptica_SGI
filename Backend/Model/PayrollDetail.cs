using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("payroll_details")]
    public class PayrollDetail
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Column("payroll_entry_id")]
        public long PayrollEntryId { get; set; }

        [ForeignKey("PayrollEntryId")]
        public PayrollEntry? PayrollEntry { get; set; }

        [Column("concept_id")]
        public long ConceptId { get; set; }

        [ForeignKey("ConceptId")]
        public PayrollConcept? Concept { get; set; }

        public double Value { get; set; } = 0;

        [MaxLength(200)]
        public string? Note { get; set; }
    }
}
