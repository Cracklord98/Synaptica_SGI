using Microsoft.EntityFrameworkCore;
using Synaptica.API.Model;

namespace Synaptica.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.ConfigureWarnings(warnings => 
                warnings.Ignore(Microsoft.EntityFrameworkCore.Diagnostics.RelationalEventId.PendingModelChangesWarning));
            
            base.OnConfiguring(optionsBuilder);
        }

        // Core
        public DbSet<User> Users { get; set; }
        public DbSet<Employee> Employees { get; set; }
        public DbSet<Manager> Managers { get; set; }
        public DbSet<EmployeeHistory> EmployeeHistories { get; set; }
        public DbSet<PerformanceEvaluation> PerformanceEvaluations { get; set; }

        // Extra Hours
        public DbSet<ExtraHour> ExtraHours { get; set; }
        public DbSet<ExtraHoursConfig> ExtraHoursConfigs { get; set; }
        public DbSet<CompensationRequest> CompensationRequests { get; set; }

        // Projects
        public DbSet<Project> Projects { get; set; }
        public DbSet<Activity> Activities { get; set; }
        public DbSet<ProjectAssignment> ProjectAssignments { get; set; }
        public DbSet<Estimation> Estimations { get; set; }

        // HR
        public DbSet<Vacancy> Vacancies { get; set; }
        public DbSet<Candidate> Candidates { get; set; }
        public DbSet<JobApplication> JobApplications { get; set; }
        public DbSet<Interview> Interviews { get; set; }
        public DbSet<InterviewFeedback> InterviewFeedbacks { get; set; }
        public DbSet<Disability> Disabilities { get; set; }
        public DbSet<VacationRequest> VacationRequests { get; set; }

        // Marketing
        public DbSet<Prospect> Prospects { get; set; }
        public DbSet<MarketingCase> MarketingCases { get; set; }
        public DbSet<MarketingChannel> MarketingChannels { get; set; }
        public DbSet<MarketingInvestment> MarketingInvestments { get; set; }
        public DbSet<MarketingCampaign> MarketingCampaigns { get; set; }
        public DbSet<InteractionLog> InteractionLogs { get; set; }

        // Payroll
        public DbSet<PayrollPeriod> PayrollPeriods { get; set; }
        public DbSet<PayrollConcept> PayrollConcepts { get; set; }
        public DbSet<PayrollEntry> PayrollEntries { get; set; }
        public DbSet<PayrollDetail> PayrollDetails { get; set; }

        // System
        public DbSet<Notification> Notifications { get; set; }
        public DbSet<AuditLog> AuditLogs { get; set; }
        public DbSet<Document> Documents { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // ─── Employee Relationships ───
            modelBuilder.Entity<Employee>()
                .HasOne(e => e.manager)
                .WithMany()
                .HasForeignKey(e => e.manager_id)
                .OnDelete(DeleteBehavior.SetNull);

            modelBuilder.Entity<Manager>()
                .HasOne(m => m.User)
                .WithOne()
                .HasForeignKey<Manager>(m => m.manager_id)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Employee>()
                .HasOne(e => e.User)
                .WithOne()
                .HasForeignKey<Employee>(e => e.id)
                .OnDelete(DeleteBehavior.Cascade);

            // ─── ExtraHour Relationships ───
            modelBuilder.Entity<ExtraHour>()
                .HasOne(eh => eh.employee)
                .WithMany()
                .HasForeignKey(eh => eh.id)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<ExtraHour>()
                .Property(e => e.date)
                .HasConversion(
                    v => v.ToUniversalTime(),
                    v => DateTime.SpecifyKind(v, DateTimeKind.Utc)
                );

            // ─── CompensationRequest Relationships ───
            modelBuilder.Entity<CompensationRequest>()
                .HasOne(cr => cr.Employee)
                .WithMany()
                .HasForeignKey(cr => cr.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<CompensationRequest>()
                .HasOne(cr => cr.ApprovedBy)
                .WithMany()
                .HasForeignKey(cr => cr.ApprovedById)
                .OnDelete(DeleteBehavior.SetNull);

            // ─── Seed Data ───
            modelBuilder.Seed();

            // ─── Activity Relationships ───
            modelBuilder.Entity<Activity>()
                .HasOne(a => a.Employee)
                .WithMany()
                .HasForeignKey(a => a.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Activity>()
                .HasOne(a => a.Project)
                .WithMany(p => p.Activities)
                .HasForeignKey(a => a.ProjectId)
                .OnDelete(DeleteBehavior.SetNull);

            // ─── ProjectAssignment Relationships ───
            modelBuilder.Entity<ProjectAssignment>()
                .HasOne(pa => pa.Project)
                .WithMany(p => p.Assignments)
                .HasForeignKey(pa => pa.ProjectId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<ProjectAssignment>()
                .HasOne(pa => pa.Employee)
                .WithMany()
                .HasForeignKey(pa => pa.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            // ─── Estimation Relationships ───
            modelBuilder.Entity<Estimation>()
                .HasOne(e => e.Project)
                .WithMany()
                .HasForeignKey(e => e.ProjectId)
                .OnDelete(DeleteBehavior.SetNull);

            // ─── HR Relationships ───
            modelBuilder.Entity<JobApplication>()
                .HasOne(ja => ja.Candidate)
                .WithMany()
                .HasForeignKey(ja => ja.CandidateId);

            modelBuilder.Entity<JobApplication>()
                .HasOne(ja => ja.Vacancy)
                .WithMany()
                .HasForeignKey(ja => ja.VacancyId);

            modelBuilder.Entity<InterviewFeedback>()
                .HasOne(ifb => ifb.Application)
                .WithMany()
                .HasForeignKey(ifb => ifb.ApplicationId);

            modelBuilder.Entity<Disability>()
                .HasOne(d => d.Employee)
                .WithMany()
                .HasForeignKey(d => d.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<VacationRequest>()
                .HasOne(vr => vr.Employee)
                .WithMany()
                .HasForeignKey(vr => vr.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<VacationRequest>()
                .HasOne(vr => vr.Approver)
                .WithMany()
                .HasForeignKey(vr => vr.ApprovedBy)
                .OnDelete(DeleteBehavior.SetNull);

            // ─── Marketing Relationships ───
            modelBuilder.Entity<InteractionLog>()
                .HasOne(il => il.Prospect)
                .WithMany()
                .HasForeignKey(il => il.ProspectId);

            modelBuilder.Entity<MarketingInvestment>()
                .HasOne(mi => mi.Channel)
                .WithMany()
                .HasForeignKey(mi => mi.ChannelId);

            modelBuilder.Entity<MarketingCampaign>()
                .HasOne(mc => mc.Channel)
                .WithMany()
                .HasForeignKey(mc => mc.ChannelId)
                .OnDelete(DeleteBehavior.SetNull);

            // ─── Payroll Relationships ───
            modelBuilder.Entity<PayrollEntry>()
                .HasOne(pe => pe.Employee)
                .WithMany()
                .HasForeignKey(pe => pe.EmployeeId);

            modelBuilder.Entity<PayrollEntry>()
                .HasOne(pe => pe.Period)
                .WithMany()
                .HasForeignKey(pe => pe.PeriodId);

            modelBuilder.Entity<PayrollDetail>()
                .HasOne(pd => pd.PayrollEntry)
                .WithMany()
                .HasForeignKey(pd => pd.PayrollEntryId);

            modelBuilder.Entity<PayrollDetail>()
                .HasOne(pd => pd.Concept)
                .WithMany()
                .HasForeignKey(pd => pd.ConceptId);

            // ─── Indexes ───
            modelBuilder.Entity<Activity>().HasIndex(a => a.EmployeeId);
            modelBuilder.Entity<Activity>().HasIndex(a => a.ProjectId);
            modelBuilder.Entity<Activity>().HasIndex(a => a.ScheduledDate);

            modelBuilder.Entity<Disability>().HasIndex(d => d.EmployeeId);
            modelBuilder.Entity<Disability>().HasIndex(d => d.Status);
            modelBuilder.Entity<Disability>().HasIndex(d => d.StartDate);

            modelBuilder.Entity<VacationRequest>().HasIndex(vr => vr.EmployeeId);
            modelBuilder.Entity<VacationRequest>().HasIndex(vr => vr.Status);
            modelBuilder.Entity<VacationRequest>().HasIndex(vr => vr.StartDate);

            modelBuilder.Entity<Notification>().HasIndex(n => n.UserId);
            modelBuilder.Entity<Notification>().HasIndex(n => n.IsRead);

            modelBuilder.Entity<AuditLog>().HasIndex(a => a.UserId);
            modelBuilder.Entity<AuditLog>().HasIndex(a => a.EntityType);
            modelBuilder.Entity<AuditLog>().HasIndex(a => a.CreatedAt);

            base.OnModelCreating(modelBuilder);
        }

    }
}
