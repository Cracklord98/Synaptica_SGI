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
        public DbSet<Article> articles { get; set; }
        public DbSet<ArticlePoint> articlePoints { get; set; }

        // Módulo HR
        public DbSet<Vacancy> vacancies { get; set; }
        public DbSet<Candidate> candidates { get; set; }
        public DbSet<JobApplication> jobApplications { get; set; }
        public DbSet<InterviewFeedback> interviewFeedbacks { get; set; }

        // Módulo Marketing
        public DbSet<Prospect> prospects { get; set; }
        public DbSet<MarketingCase> marketingCases { get; set; }
        public DbSet<InteractionLog> interactionLogs { get; set; }
        public DbSet<MarketingChannel> marketingChannels { get; set; }
        public DbSet<MarketingInvestment> marketingInvestments { get; set; }

        // Módulo Nómina
        public DbSet<PayrollPeriod> payrollPeriods { get; set; }
        public DbSet<PayrollConcept> payrollConcepts { get; set; }
        public DbSet<PayrollEntry> payrollEntries { get; set; }
        public DbSet<PayrollDetail> payrollDetails { get; set; }

        // Módulo Estimaciones
        public DbSet<Estimation> estimations { get; set; }

        // Módulo HR - Incapacidades y Vacaciones
        public DbSet<Disability> disabilities { get; set; }
        public DbSet<VacationRequest> vacationRequests { get; set; }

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
            // Seed data using extension method
            modelBuilder.Seed();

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

            // Relación entre JobApplication, Candidate y Vacancy
            modelBuilder.Entity<JobApplication>()
                .HasOne(ja => ja.Candidate)
                .WithMany()
                .HasForeignKey(ja => ja.CandidateId);

            modelBuilder.Entity<JobApplication>()
                .HasOne(ja => ja.Vacancy)
                .WithMany()
                .HasForeignKey(ja => ja.VacancyId);

            // Relación entre InterviewFeedback y JobApplication
            modelBuilder.Entity<InterviewFeedback>()
                .HasOne(ifb => ifb.Application)
                .WithMany()
                .HasForeignKey(ifb => ifb.ApplicationId);

            // Relación entre InteractionLog y Prospect
            modelBuilder.Entity<InteractionLog>()
                .HasOne(il => il.Prospect)
                .WithMany()
                .HasForeignKey(il => il.ProspectId);

            // Relación entre MarketingInvestment y MarketingChannel
            modelBuilder.Entity<MarketingInvestment>()
                .HasOne(mi => mi.Channel)
                .WithMany()
                .HasForeignKey(mi => mi.ChannelId);

            // Relación entre PayrollEntry, Employee y Period
            modelBuilder.Entity<PayrollEntry>()
                .HasOne(pe => pe.Employee)
                .WithMany()
                .HasForeignKey(pe => pe.EmployeeId);

            modelBuilder.Entity<PayrollEntry>()
                .HasOne(pe => pe.Period)
                .WithMany()
                .HasForeignKey(pe => pe.PeriodId);

            // Relación entre PayrollDetail, PayrollEntry y Concept
            modelBuilder.Entity<PayrollDetail>()
                .HasOne(pd => pd.PayrollEntry)
                .WithMany()
                .HasForeignKey(pd => pd.PayrollEntryId);

            modelBuilder.Entity<PayrollDetail>()
                .HasOne(pd => pd.Concept)
                .WithMany()
                .HasForeignKey(pd => pd.ConceptId);

            // Relación entre Disability y Employee
            modelBuilder.Entity<Disability>()
                .HasOne(d => d.Employee)
                .WithMany()
                .HasForeignKey(d => d.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            // Relación entre VacationRequest y Employee
            modelBuilder.Entity<VacationRequest>()
                .HasOne(vr => vr.Employee)
                .WithMany()
                .HasForeignKey(vr => vr.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            // Relación entre VacationRequest y Approver
            modelBuilder.Entity<VacationRequest>()
                .HasOne(vr => vr.Approver)
                .WithMany()
                .HasForeignKey(vr => vr.ApprovedBy)
                .OnDelete(DeleteBehavior.SetNull);

            // Índices para Disability
            modelBuilder.Entity<Disability>()
                .HasIndex(d => d.EmployeeId);
            modelBuilder.Entity<Disability>()
                .HasIndex(d => d.Status);
            modelBuilder.Entity<Disability>()
                .HasIndex(d => d.StartDate);

            // Índices para VacationRequest
            modelBuilder.Entity<VacationRequest>()
                .HasIndex(vr => vr.EmployeeId);
            modelBuilder.Entity<VacationRequest>()
                .HasIndex(vr => vr.Status);
            modelBuilder.Entity<VacationRequest>()
                .HasIndex(vr => vr.StartDate);

            base.OnModelCreating(modelBuilder);
        }

    }
}
