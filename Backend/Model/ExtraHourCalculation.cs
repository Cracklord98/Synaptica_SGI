namespace ExtraHours.API.Model
{
    public class ExtraHourCalculation
    {
        public double diurnal { get; set; }
        public double nocturnal { get; set; }
        public double diurnalHoliday { get; set; }
        public double nocturnalHoliday { get; set; }
        public double extraHours { get; set; }

        // Montos calculados por tipo de hora extra
        public double diurnalAmount { get; set; }
        public double nocturnalAmount { get; set; }
        public double diurnalHolidayAmount { get; set; }
        public double nocturnalHolidayAmount { get; set; }
        public double totalAmount { get; set; }
    }
}
