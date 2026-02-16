namespace ExtraHours.API.Model
{
    public class VacationBalance
    {
        public long EmployeeId { get; set; }
        public int Available { get; set; }
        public int Used { get; set; }
        public int Pending { get; set; }
        public int Total { get; set; }
    }
}
