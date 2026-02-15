using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExtraHours.API.Model
{
    [Table("payroll_entries")]
    public class PayrollEntry
    {
        [Key]
        [Column("id")]
        public long Id { get; set; }

        [Column("employee_id")]
        public long EmployeeId { get; set; }

        [ForeignKey("EmployeeId")]
        public Employee? Employee { get; set; }

        [Column("period_id")]
        public long PeriodId { get; set; }

        [ForeignKey("PeriodId")]
        public PayrollPeriod? Period { get; set; }

        public double TotalEarnings { get; set; } = 0;
        public double TotalDeductions { get; set; } = 0;
        public double NetSalary { get; set; } = 0;

        public DateTime ProcessedAt { get; set; } = DateTime.UtcNow;

        public bool IsPaid { get; set; } = false;
        public DateTime? PaymentDate { get; set; }
    }
}
