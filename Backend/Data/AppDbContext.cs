using Microsoft.EntityFrameworkCore;
using ExtraHours.API.Model;

namespace ExtraHours.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Employee> employees { get; set; }
        public DbSet<ExtraHour> extraHours { get; set; }
        public DbSet<ExtraHoursConfig> extraHoursConfigs { get; set; }
        public DbSet<Manager> managers { get; set; }
        public DbSet<User> users { get; set; }
        public DbSet<CompensationRequest> compensationRequests { get; set; }
        public DbSet<Project> projects { get; set; }
        public DbSet<Activity> activities { get; set; }
        public DbSet<ProjectAssignment> projectAssignments { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Relación entre Employee y Manager
            modelBuilder.Entity<Employee>()
                .HasOne(e => e.manager)
                .WithMany()
                .HasForeignKey(e => e.manager_id)
                .OnDelete(DeleteBehavior.SetNull); // Si se elimina un manager, establecer manager_id en NULL

            // Relación entre Manager y User
            modelBuilder.Entity<Manager>()
                .HasOne(m => m.User)
                .WithOne()
                .HasForeignKey<Manager>(m => m.manager_id)
                .OnDelete(DeleteBehavior.Cascade); // Eliminar el manager si se elimina el usuario asociado

            // Relación entre Employee y User
            modelBuilder.Entity<Employee>()
                .HasOne(e => e.User)
                .WithOne()
                .HasForeignKey<Employee>(e => e.id)
                .OnDelete(DeleteBehavior.Cascade); // Eliminar el empleado si se elimina el usuario asociado

            // Relación entre ExtraHour y Employee
            modelBuilder.Entity<ExtraHour>()
                .HasOne(eh => eh.employee)
                .WithMany()
                .HasForeignKey(eh => eh.id)
                .OnDelete(DeleteBehavior.Cascade); // Eliminar las horas extras si se elimina el empleado

            // Relación entre CompensationRequest y Employee
            modelBuilder.Entity<CompensationRequest>()
                .HasOne(cr => cr.Employee)
                .WithMany()
                .HasForeignKey(cr => cr.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            // Relación entre CompensationRequest y User (ApprovedBy)
            modelBuilder.Entity<CompensationRequest>()
                .HasOne(cr => cr.ApprovedBy)
                .WithMany()
                .HasForeignKey(cr => cr.ApprovedById)
                .OnDelete(DeleteBehavior.SetNull);

            // Datos iniciales para ExtraHoursConfig
            modelBuilder.Entity<ExtraHoursConfig>().HasData(new ExtraHoursConfig { id = 1 });

            // Configuración de la propiedad 'date' en UTC
            modelBuilder.Entity<ExtraHour>()
                .Property(e => e.date)
                .HasConversion(
                    v => v.ToUniversalTime(),  // Convierte a UTC al guardar
                    v => DateTime.SpecifyKind(v, DateTimeKind.Utc) // Convierte a UTC al leer
                );

            // Relación entre Activity y Employee
            modelBuilder.Entity<Activity>()
                .HasOne(a => a.Employee)
                .WithMany()
                .HasForeignKey(a => a.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            // Relación entre Activity y Project
            modelBuilder.Entity<Activity>()
                .HasOne(a => a.Project)
                .WithMany(p => p.Activities)
                .HasForeignKey(a => a.ProjectId)
                .OnDelete(DeleteBehavior.SetNull);

            // Relación entre ProjectAssignment y Project
            modelBuilder.Entity<ProjectAssignment>()
                .HasOne(pa => pa.Project)
                .WithMany(p => p.Assignments)
                .HasForeignKey(pa => pa.ProjectId)
                .OnDelete(DeleteBehavior.Cascade);

            // Relación entre ProjectAssignment y Employee
            modelBuilder.Entity<ProjectAssignment>()
                .HasOne(pa => pa.Employee)
                .WithMany()
                .HasForeignKey(pa => pa.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            // Índices para Activity
            modelBuilder.Entity<Activity>()
                .HasIndex(a => a.EmployeeId);
            modelBuilder.Entity<Activity>()
                .HasIndex(a => a.ProjectId);
            modelBuilder.Entity<Activity>()
                .HasIndex(a => a.ScheduledDate);

            base.OnModelCreating(modelBuilder);
        }

    }
}
