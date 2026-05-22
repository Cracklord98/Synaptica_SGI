using Microsoft.EntityFrameworkCore;
using Synaptica.API.Model;

namespace Synaptica.API.Data
{
    public static class ModelBuilderExtensions
    {
        public static void Seed(this ModelBuilder modelBuilder)
        {
            // Hash for "password123"
            var passwordHash = "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m."; 

            // Seed Users
            modelBuilder.Entity<User>().HasData(
                new User { id = 1, email = "carlos_perez@example.com", name = "Carlos Miguel Pérez Sánchez", passwordHash = passwordHash, role = "manager", username = "carlos_perez" },
                new User { id = 2, email = "laura_gomez@example.com", name = "Laura Patricia Gómez Torres", passwordHash = passwordHash, role = "superusuario", username = "laura_gomez" },
                new User { id = 3, email = "maria_sanchez@example.com", name = "María Fernanda Sánchez Morales", passwordHash = passwordHash, role = "manager", username = "maria_sanchez" },
                new User { id = 4, email = "luis_fernandez@example.com", name = "Luis Javier Fernández Gutiérrez", passwordHash = passwordHash, role = "manager", username = "luis_fernandez" },
                new User { id = 5, email = "paula_ramirez@example.com", name = "Paula Andrea Ramírez Quintana", passwordHash = passwordHash, role = "manager", username = "paula_ramirez" },
                new User { id = 123473, email = "diego_lopez@example.com", name = "Diego López Ramírez", passwordHash = passwordHash, role = "empleado", username = "diego_lopez" },
                new User { id = 123541, email = "isabel_pineda@example.com", name = "Isabel Pineda Salcedo", passwordHash = passwordHash, role = "empleado", username = "isabel_pineda" },
                new User { id = 123495, email = "antonio_salcedo@example.com", name = "Antonio Salcedo López", passwordHash = passwordHash, role = "empleado", username = "antonio_salcedo" },
                new User { id = 123525, email = "anapaula_montoya@example.com", name = "Ana Paula Montoya Estrada", passwordHash = passwordHash, role = "empleado", username = "anapaula_montoya" },
                new User { id = 123456, email = "ana_garcia@example.com", name = "Ana María García López", passwordHash = passwordHash, role = "empleado", username = "ana_garcia" },
                new User { id = 123643, email = "lina_morales@example.com", name = "Lina Morales Díaz", passwordHash = passwordHash, role = "empleado", username = "lina_morales" },
                new User { id = 123529, email = "julio_calderon@example.com", name = "Julio Calderón Pineda", passwordHash = passwordHash, role = "empleado", username = "julio_calderon" },
                new User { id = 654321, email = "juan.peréz@example.com", name = "Juan Peréz", passwordHash = passwordHash, role = "empleado", username = "juan.peréz" },
                new User { id = 123462, email = "miguel_torres@example.com", name = "Miguel Ángel Torres Jiménez", passwordHash = passwordHash, role = "empleado", username = "miguel_torres" },
                new User { id = 12349, email = "jose.miguel.ospina.@example.com", name = "Jose Miguel Ospina ", passwordHash = passwordHash, role = "empleado", username = "jose.miguel.ospina." }
            );

            // Seed Managers
            modelBuilder.Entity<Manager>().HasData(
                new Manager { manager_id = 1, manager_name = "Carlos Miguel Pérez Sánchez" },
                new Manager { manager_id = 2, manager_name = "Laura Patricia Gómez Torres" },
                new Manager { manager_id = 3, manager_name = "María Fernanda Sánchez Morales" },
                new Manager { manager_id = 4, manager_name = "Luis Javier Fernández Gutiérrez" },
                new Manager { manager_id = 5, manager_name = "Paula Andrea Ramírez Quintana" }
            );

            // Seed Employees
            modelBuilder.Entity<Employee>().HasData(
                new Employee { id = 123473, name = "Diego López Ramírez", position = "Desarrollador Full Stack", salary = 5220620, manager_id = 1 },
                new Employee { id = 123541, name = "Isabel Pineda Salcedo", position = "Ingeniera QA", salary = 5472593, manager_id = 2 },
                new Employee { id = 123495, name = "Antonio Salcedo López", position = "DevOps Engineer", salary = 7929343, manager_id = 2 },
                new Employee { id = 123525, name = "Ana Paula Montoya Estrada", position = "Analista de Negocio", salary = 6800936, manager_id = 2 },
                new Employee { id = 123456, name = "Ana María García López", position = "Arquitecta de Software", salary = 4500000, manager_id = 1 },
                new Employee { id = 123643, name = "Lina Morales Díaz", position = "Project Manager", salary = 3429870, manager_id = 4 },
                new Employee { id = 123529, name = "Julio Calderón Pineda", position = "Consultor SAP", salary = 4030289, manager_id = 4 },
                new Employee { id = 654321, name = "Juan Peréz", position = "Desarrollador Mobile", salary = 4500000, manager_id = 2 },
                new Employee { id = 123462, name = "Miguel Ángel Torres Jiménez", position = "Gerente de Tecnología", salary = 7891234, manager_id = 5 },
                new Employee { id = 12349, name = "Jose Miguel Ospina ", position = "Líder Técnico", salary = 6500000, manager_id = 2 }
            );

            // Seed ExtraHoursConfig
            modelBuilder.Entity<ExtraHoursConfig>().HasData(
                new ExtraHoursConfig
                {
                    id = 1,
                    weeklyExtraHoursLimit = 12,
                    diurnalMultiplier = 1.25,
                    nocturnalMultiplier = 1.75,
                    diurnalHolidayMultiplier = 2.0,
                    nocturnalHolidayMultiplier = 2.5,
                    diurnalStart = new TimeSpan(6, 0, 0),
                    diurnalEnd = new TimeSpan(21, 0, 0)
                }
            );

            // Seed ExtraHours (Sampling some from backup)
            modelBuilder.Entity<ExtraHour>().HasData(
                new ExtraHour { registry = 112, id = 123456, date = new DateTime(2025, 4, 11, 0, 0, 0, DateTimeKind.Utc), startTime = new TimeSpan(20, 0, 0), endTime = new TimeSpan(22, 0, 0), diurnal = 1, nocturnal = 1, extraHours = 2, observations = "Corrección de errores críticos en prod", approved = false },
                new ExtraHour { registry = 135, id = 123456, date = new DateTime(2025, 4, 4, 0, 0, 0, DateTimeKind.Utc), startTime = new TimeSpan(13, 6, 0), endTime = new TimeSpan(14, 24, 0), diurnal = 1.3, nocturnal = 0, extraHours = 1.3, observations = "Mantenimiento servidor DB", approved = true, ApprovedByManagerId = 1 },
                new ExtraHour { registry = 106, id = 123456, date = new DateTime(2025, 4, 5, 0, 0, 0, DateTimeKind.Utc), startTime = new TimeSpan(17, 30, 0), endTime = new TimeSpan(19, 30, 0), diurnal = 2, nocturnal = 0, extraHours = 2, observations = "Despliegue de release v2.1", approved = true, ApprovedByManagerId = 1 },
                new ExtraHour { registry = 114, id = 123462, date = new DateTime(2025, 4, 6, 0, 0, 0, DateTimeKind.Utc), startTime = new TimeSpan(7, 4, 0), endTime = new TimeSpan(10, 4, 0), diurnal = 0, nocturnal = 0, diurnalHoliday = 3, extraHours = 3, observations = "Soporte fin de semana Bancolombia", approved = false },
                new ExtraHour { registry = 117, id = 123473, date = new DateTime(2025, 4, 5, 0, 0, 0, DateTimeKind.Utc), startTime = new TimeSpan(19, 7, 0), endTime = new TimeSpan(21, 7, 0), diurnal = 1.88, nocturnal = 0.12, extraHours = 2, observations = "Atención incidente seguridad", approved = true, ApprovedByManagerId = 1 },
                new ExtraHour { registry = 128, id = 123643, date = new DateTime(2025, 4, 6, 0, 0, 0, DateTimeKind.Utc), startTime = new TimeSpan(9, 0, 0), endTime = new TimeSpan(12, 0, 0), diurnal = 0, nocturnal = 0, diurnalHoliday = 3, extraHours = 3, observations = "Reunión comité directivo", approved = true, ApprovedByManagerId = 2 }
            );

            // Seed Projects
            var fixedDate = DateTime.SpecifyKind(new DateTime(2025, 1, 1), DateTimeKind.Utc);
            modelBuilder.Entity<Project>().HasData(
                new Project { Id = 1, Name = "Banca Móvil 2.0", Description = "Rediseño completo de la app móvil para clientes personas.", Status = "InProgress", ClientName = "Banco Nacional", StartDate = fixedDate, CreatedAt = fixedDate, UpdatedAt = fixedDate },
                new Project { Id = 2, Name = "Migración Core Bancario", Description = "Migración de sistema legacy a microservicios en Azure.", Status = "Planning", ClientName = "Bancolombia", StartDate = DateTime.SpecifyKind(new DateTime(2025, 2, 1), DateTimeKind.Utc), CreatedAt = fixedDate, UpdatedAt = fixedDate },
                new Project { Id = 3, Name = "Sistema de Detección de Fraude", Description = "Implementación de modelos ML para detectar transacciones sospechosas en tiempo real.", Status = "InProgress", ClientName = "Bancolombia", StartDate = DateTime.SpecifyKind(new DateTime(2025, 3, 1), DateTimeKind.Utc), CreatedAt = fixedDate, UpdatedAt = fixedDate },
                new Project { Id = 4, Name = "Portal Corporativo", Description = "Nuevo portal para clientes empresariales con dashboard financiero.", Status = "Completed", ClientName = "Banco Internacional", StartDate = DateTime.SpecifyKind(new DateTime(2024, 6, 1), DateTimeKind.Utc), EndDate = DateTime.SpecifyKind(new DateTime(2024, 12, 15), DateTimeKind.Utc), CreatedAt = fixedDate, UpdatedAt = fixedDate }
            );




            // Seed ProjectAssignments
            modelBuilder.Entity<ProjectAssignment>().HasData(
                new ProjectAssignment { Id = 1, ProjectId = 1, EmployeeId = 123473, Role = "Frontend Dev", StartDate = fixedDate, IsActive = true, CreatedAt = fixedDate }, // Diego en Banca Móvil
                new ProjectAssignment { Id = 2, ProjectId = 1, EmployeeId = 654321, Role = "Mobile Dev", StartDate = fixedDate, IsActive = true, CreatedAt = fixedDate }, // Juan Perez en Banca Móvil
                new ProjectAssignment { Id = 3, ProjectId = 2, EmployeeId = 123456, Role = "Arquitecto", StartDate = fixedDate, IsActive = true, CreatedAt = fixedDate }, // Ana Garcia en Core Bancario
                new ProjectAssignment { Id = 4, ProjectId = 2, EmployeeId = 12349, Role = "Tech Lead", StartDate = fixedDate, IsActive = true, CreatedAt = fixedDate }, // Jose Ospina en Core Bancario
                new ProjectAssignment { Id = 5, ProjectId = 3, EmployeeId = 123462, Role = "Project Manager", StartDate = fixedDate, IsActive = true, CreatedAt = fixedDate }, // Miguel Torres en Fraude
                new ProjectAssignment { Id = 6, ProjectId = 3, EmployeeId = 123525, Role = "Data Scientist", StartDate = fixedDate, IsActive = true, CreatedAt = fixedDate } // Ana Montoya en Fraude
            );

            // Seed Activities
            modelBuilder.Entity<Activity>().HasData(
                new Activity { Id = 1, ProjectId = 1, EmployeeId = 123473, Title = "Implementar Login Biométrico", Description = "Integrar SDK de huella y rostro en App Android", ActivityType = "Development", ScheduledDate = fixedDate.AddDays(5), EstimatedHours = 8, ActualHours = 0, Status = "Pending", Priority = "High", CreatedAt = fixedDate, UpdatedAt = fixedDate },
                new Activity { Id = 2, ProjectId = 1, EmployeeId = 654321, Title = "Diseñar Pantalla de Transferencias", Description = "Crear UI/UX para transferencias inmediatas", ActivityType = "Design", ScheduledDate = fixedDate.AddDays(2), EstimatedHours = 5, ActualHours = 5, Status = "Completed", Priority = "Medium", Comments = "Aprobado por cliente", CompletedDate = fixedDate.AddDays(3), CreatedAt = fixedDate, UpdatedAt = fixedDate },
                new Activity { Id = 3, ProjectId = 2, EmployeeId = 123456, Title = "Definir Arquitectura Microservicios", Description = "Documentar patrones de comunicación entre servicios", ActivityType = "Architecture", ScheduledDate = fixedDate, EstimatedHours = 16, ActualHours = 12, Status = "In Progress", Priority = "Critical", CreatedAt = fixedDate, UpdatedAt = fixedDate },
                new Activity { Id = 4, ProjectId = 3, EmployeeId = 123525, Title = "Entrenar Modelo Anomalías", Description = "Ejecutar entrenamiento con dataset de Q4 2024", ActivityType = "DataScience", ScheduledDate = fixedDate.AddDays(10), EstimatedHours = 24, ActualHours = 0, Status = "Pending", Priority = "High", CreatedAt = fixedDate, UpdatedAt = fixedDate }
            );

            // Seed CompensationRequests
            modelBuilder.Entity<CompensationRequest>().HasData(
                new CompensationRequest { Id = 1, EmployeeId = 123456, WorkDate = fixedDate.AddDays(-10), RequestedCompensationDate = fixedDate.AddDays(5), Status = "Pending", Justification = "Compensación por horas extra en despliegue fin de semana", RequestedAt = fixedDate },
                new CompensationRequest { Id = 2, EmployeeId = 123473, WorkDate = fixedDate.AddDays(-20), RequestedCompensationDate = fixedDate.AddDays(-5), Status = "Approved", Justification = "Día libre por guardia nocturna", ApprovedById = 1, RequestedAt = fixedDate.AddDays(-15), DecidedAt = fixedDate.AddDays(-14) },
                new CompensationRequest { Id = 3, EmployeeId = 654321, WorkDate = fixedDate.AddDays(-25), RequestedCompensationDate = fixedDate.AddDays(-10), Status = "Rejected", Justification = "Solicitud personal", ApprovedById = 2, RequestedAt = fixedDate.AddDays(-20), DecidedAt = fixedDate.AddDays(-19) }
            );
            // Seed Vacancies
            modelBuilder.Entity<Vacancy>().HasData(
                new Vacancy { Id = 1, Title = "Senior Full Stack Developer", Department = "Tecnología", Location = "Bogotá", Type = "Tiempo Completo", SalaryMin = 8000000, SalaryMax = 12000000, Status = "open", Priority = "high", CreatedAt = fixedDate },
                new Vacancy { Id = 2, Title = "Digital Marketing Analyst", Department = "Marketing", Location = "Remoto", Type = "Tiempo Completo", SalaryMin = 4500000, SalaryMax = 6000000, Status = "open", Priority = "medium", CreatedAt = fixedDate }
            );

            // Seed Candidates
            modelBuilder.Entity<Candidate>().HasData(
                new Candidate { Id = 1, Name = "Carlos Rodríguez", Email = "carlos.rod@example.com", Phone = "3001234567", Position = "Senior Full Stack Developer" },
                new Candidate { Id = 2, Name = "Andrea Martínez", Email = "andrea.mtz@example.com", Phone = "3109876543", Position = "Senior Full Stack Developer" }
            );

            // Seed Job Applications
            modelBuilder.Entity<JobApplication>().HasData(
                new JobApplication { Id = 1, CandidateId = 1, VacancyId = 1, Stage = "Entrevista técnica", Rating = 4.5, Source = "LinkedIn", AppliedAt = fixedDate },
                new JobApplication { Id = 2, CandidateId = 2, VacancyId = 1, Stage = "Entrevista RRHH", Rating = 4.2, Source = "Referido", AppliedAt = fixedDate }
            );

            // Seed Prospects
            modelBuilder.Entity<Prospect>().HasData(
                new Prospect { Id = 1, Company = "Tech Solutions S.A.S", ContactName = "Roberto Mejía", Email = "roberto@tech.com", Phone = "3204561234", Channel = "LinkedIn", Stage = "Propuesta", ExpectedValue = 15000000, CreatedAt = fixedDate },
                new Prospect { Id = 2, Company = "Innovatech", ContactName = "Laura Sánchez", Email = "laura@innovatech.co", Phone = "3157894561", Channel = "Referido", Stage = "Contacto inicial", ExpectedValue = 8500000, CreatedAt = fixedDate }
            );

            // Seed Marketing Channels
            modelBuilder.Entity<MarketingChannel>().HasData(
                new MarketingChannel { Id = 1, Name = "LinkedIn", Color = "#0077B5", LeadsGenerated = 145, ConversionRate = 12.5, Investment = 4500000, IsActive = true, CreatedAt = fixedDate },
                new MarketingChannel { Id = 2, Name = "Google Ads", Color = "#4285F4", LeadsGenerated = 320, ConversionRate = 8.3, Investment = 8200000, IsActive = true, CreatedAt = fixedDate },
                new MarketingChannel { Id = 3, Name = "Facebook", Color = "#1877F2", LeadsGenerated = 210, ConversionRate = 6.1, Investment = 3800000, IsActive = true, CreatedAt = fixedDate },
                new MarketingChannel { Id = 4, Name = "Referidos", Color = "#10B981", LeadsGenerated = 89, ConversionRate = 22.4, Investment = 1200000, IsActive = true, CreatedAt = fixedDate },
                new MarketingChannel { Id = 5, Name = "Email Marketing", Color = "#F59E0B", LeadsGenerated = 175, ConversionRate = 4.8, Investment = 2100000, IsActive = true, CreatedAt = fixedDate },
                new MarketingChannel { Id = 6, Name = "Eventos", Color = "#8B5CF6", LeadsGenerated = 65, ConversionRate = 18.5, Investment = 5500000, IsActive = true, CreatedAt = fixedDate }
            );

            // Seed Marketing Investments (monthly data for 2025)
            modelBuilder.Entity<MarketingInvestment>().HasData(
                // LinkedIn
                new MarketingInvestment { Id = 1, ChannelId = 1, Year = 2025, Month = 1, Amount = 3200000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 2, ChannelId = 1, Year = 2025, Month = 2, Amount = 3800000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 3, ChannelId = 1, Year = 2025, Month = 3, Amount = 4100000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 4, ChannelId = 1, Year = 2025, Month = 4, Amount = 4500000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 5, ChannelId = 1, Year = 2025, Month = 5, Amount = 4800000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 6, ChannelId = 1, Year = 2025, Month = 6, Amount = 5200000, CreatedAt = fixedDate },
                // Google Ads
                new MarketingInvestment { Id = 7, ChannelId = 2, Year = 2025, Month = 1, Amount = 6500000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 8, ChannelId = 2, Year = 2025, Month = 2, Amount = 7000000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 9, ChannelId = 2, Year = 2025, Month = 3, Amount = 7200000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 10, ChannelId = 2, Year = 2025, Month = 4, Amount = 7800000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 11, ChannelId = 2, Year = 2025, Month = 5, Amount = 8000000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 12, ChannelId = 2, Year = 2025, Month = 6, Amount = 8200000, CreatedAt = fixedDate },
                // Facebook
                new MarketingInvestment { Id = 13, ChannelId = 3, Year = 2025, Month = 1, Amount = 2800000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 14, ChannelId = 3, Year = 2025, Month = 2, Amount = 3000000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 15, ChannelId = 3, Year = 2025, Month = 3, Amount = 3200000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 16, ChannelId = 3, Year = 2025, Month = 4, Amount = 3500000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 17, ChannelId = 3, Year = 2025, Month = 5, Amount = 3600000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 18, ChannelId = 3, Year = 2025, Month = 6, Amount = 3800000, CreatedAt = fixedDate },
                // Referidos
                new MarketingInvestment { Id = 19, ChannelId = 4, Year = 2025, Month = 1, Amount = 800000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 20, ChannelId = 4, Year = 2025, Month = 2, Amount = 900000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 21, ChannelId = 4, Year = 2025, Month = 3, Amount = 1000000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 22, ChannelId = 4, Year = 2025, Month = 4, Amount = 1100000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 23, ChannelId = 4, Year = 2025, Month = 5, Amount = 1150000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 24, ChannelId = 4, Year = 2025, Month = 6, Amount = 1200000, CreatedAt = fixedDate },
                // Email Marketing
                new MarketingInvestment { Id = 25, ChannelId = 5, Year = 2025, Month = 1, Amount = 1500000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 26, ChannelId = 5, Year = 2025, Month = 2, Amount = 1650000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 27, ChannelId = 5, Year = 2025, Month = 3, Amount = 1800000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 28, ChannelId = 5, Year = 2025, Month = 4, Amount = 1900000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 29, ChannelId = 5, Year = 2025, Month = 5, Amount = 2000000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 30, ChannelId = 5, Year = 2025, Month = 6, Amount = 2100000, CreatedAt = fixedDate },
                // Eventos
                new MarketingInvestment { Id = 31, ChannelId = 6, Year = 2025, Month = 1, Amount = 4000000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 32, ChannelId = 6, Year = 2025, Month = 2, Amount = 3500000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 33, ChannelId = 6, Year = 2025, Month = 3, Amount = 4200000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 34, ChannelId = 6, Year = 2025, Month = 4, Amount = 5000000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 35, ChannelId = 6, Year = 2025, Month = 5, Amount = 5200000, CreatedAt = fixedDate },
                new MarketingInvestment { Id = 36, ChannelId = 6, Year = 2025, Month = 6, Amount = 5500000, CreatedAt = fixedDate }
            );

            // Seed Marketing Cases (Success Stories)
            modelBuilder.Entity<MarketingCase>().HasData(
                new MarketingCase
                {
                    Id = 1,
                    Client = "Banco Nacional de Colombia",
                    Industry = "Banca y Finanzas",
                    Challenge = "El banco necesitaba modernizar su plataforma de banca digital que tenía más de 8 años de antigüedad, con tiempos de respuesta lentos y una tasa de abandono del 45% en el proceso de apertura de cuentas en línea.",
                    Solution = "Implementamos una solución integral con arquitectura de microservicios en Azure, rediseño UX/UI basado en Design Thinking, y migración progresiva usando el patrón Strangler Fig para minimizar riesgos.",
                    Results = "Reducción del 65% en tiempos de carga, aumento del 180% en aperturas de cuentas digitales, y NPS pasó de 32 a 78 puntos en 6 meses.",
                    Testimonial = "Synaptica transformó nuestra visión digital. El equipo no solo entregó a tiempo, sino que superó nuestras expectativas en cada sprint. — CTO, Banco Nacional",
                    ProjectValue = 450000000,
                    CreatedAt = fixedDate
                },
                new MarketingCase
                {
                    Id = 2,
                    Client = "Seguros Bolívar",
                    Industry = "Seguros",
                    Challenge = "El proceso de reclamaciones tomaba en promedio 15 días hábiles con múltiples puntos de contacto manual, generando insatisfacción en los clientes y altos costos operativos.",
                    Solution = "Desarrollamos un sistema de gestión de reclamaciones con automatización RPA, integración de ML para detección de fraude, y un portal de autoservicio para los asegurados con seguimiento en tiempo real.",
                    Results = "Tiempo de resolución reducido a 3 días hábiles, detección de fraude mejorada en 40%, y ahorro operativo de $2.100M anuales.",
                    Testimonial = "La automatización que implementó Synaptica nos permitió escalar sin aumentar personal. Es un caso de éxito que presentamos en nuestro board cada trimestre. — VP Operaciones",
                    ProjectValue = 280000000,
                    CreatedAt = fixedDate
                },
                new MarketingCase
                {
                    Id = 3,
                    Client = "Grupo Éxito",
                    Industry = "Retail",
                    Challenge = "La cadena de retail necesitaba unificar los datos de sus 500+ tiendas para tener visibilidad en tiempo real del inventario y predecir la demanda con mayor precisión.",
                    Solution = "Creamos un Data Lake en AWS con pipelines ETL automatizados, dashboards ejecutivos en Power BI, y modelos predictivos de demanda usando XGBoost entrenados con 3 años de datos históricos.",
                    Results = "Reducción del 35% en quiebres de inventario, mejora del 22% en rotación, y ROI del proyecto alcanzado en solo 8 meses.",
                    Testimonial = "Pasamos de tomar decisiones con datos de la semana pasada a tener visibilidad minuto a minuto. Esto cambió completamente nuestra estrategia de abastecimiento. — Director Supply Chain",
                    ProjectValue = 380000000,
                    CreatedAt = fixedDate
                }
            );

            // Seed Payroll Concepts - Actualizado a valores base o proyectados para 2026
            modelBuilder.Entity<PayrollConcept>().HasData(
                new PayrollConcept { Id = 1, Name = "Salario Base", Code = "SAL_BASE", Type = "Devengo", IsFixed = true },
                // Auxilio de Transporte proyectado para 2026 (aprox. 185.000, antes 162.000 de 2024)
                new PayrollConcept { Id = 2, Name = "Auxilio de Transporte", Code = "AUX_TRANS", Type = "Devengo", IsFixed = true, DefaultValue = 185000 },
                new PayrollConcept { Id = 3, Name = "Salud (Empleado)", Code = "SS_SALUD", Type = "Deducción", IsFixed = false, DefaultValue = 0.04 },
                new PayrollConcept { Id = 4, Name = "Pensión (Empleado)", Code = "SS_PENSION", Type = "Deducción", IsFixed = false, DefaultValue = 0.04 }
            );

            // Seed Performance Evaluations for all 10 employees for 2026
            modelBuilder.Entity<PerformanceEvaluation>().HasData(
                new PerformanceEvaluation 
                { 
                    Id = 1, 
                    EmployeeId = 123473, // Diego López Ramírez
                    EvaluatorId = 1, // Carlos Pérez (Manager)
                    EvaluationDate = DateTime.UtcNow, 
                    Period = "Annual 2026", 
                    Performance = "high", 
                    Potential = "high", 
                    TechnicalSkillScore = 90, 
                    SoftSkillScore = 85, 
                    LeadershipScore = 80, 
                    EngagementScore = 95, 
                    Strengths = "Excelente capacidad técnica y de desarrollo Full Stack, gran proactividad y magnífico trabajo en equipo.", 
                    Opportunities = "Mejorar la delegación de tareas complejas en otros compañeros.", 
                    RiskLevel = "low", 
                    Comments = "Diego ha superado todas las expectativas en el rediseño de Banca Móvil. Es un referente técnico clave." 
                },
                new PerformanceEvaluation 
                { 
                    Id = 2, 
                    EmployeeId = 123541, // Isabel Pineda Salcedo
                    EvaluatorId = 2, // Laura Gómez
                    EvaluationDate = DateTime.UtcNow, 
                    Period = "Annual 2026", 
                    Performance = "high", 
                    Potential = "medium", 
                    TechnicalSkillScore = 85, 
                    SoftSkillScore = 90, 
                    LeadershipScore = 75, 
                    EngagementScore = 88, 
                    Strengths = "Excelente atención al detalle, diseño riguroso de planes de prueba y comunicación asertiva.", 
                    Opportunities = "Capacitarse en automatización avanzada de pruebas de rendimiento (Performance Testing).", 
                    RiskLevel = "low", 
                    Comments = "Isabel garantiza que cada entrega cumpla con los estándares más altos. Gran aporte en comunicación de equipo." 
                },
                new PerformanceEvaluation 
                { 
                    Id = 3, 
                    EmployeeId = 123495, // Antonio Salcedo López
                    EvaluatorId = 2, // Laura Gómez
                    EvaluationDate = DateTime.UtcNow, 
                    Period = "Annual 2026", 
                    Performance = "medium", 
                    Potential = "high", 
                    TechnicalSkillScore = 92, 
                    SoftSkillScore = 70, 
                    LeadershipScore = 80, 
                    EngagementScore = 85, 
                    Strengths = "Sólidos conocimientos en pipelines de CI/CD, IaC (Terraform) y administración de Kubernetes en Azure.", 
                    Opportunities = "Desarrollar habilidades blandas y metodologías de comunicación interpersonal.", 
                    RiskLevel = "medium", 
                    Comments = "Antonio es un genio técnico. Si logra mejorar su interacción y habilidades blandas con el resto de la empresa, su potencial es ilimitado." 
                },
                new PerformanceEvaluation 
                { 
                    Id = 4, 
                    EmployeeId = 123525, // Ana Paula Montoya Estrada
                    EvaluatorId = 2, // Laura Gómez
                    EvaluationDate = DateTime.UtcNow, 
                    Period = "Annual 2026", 
                    Performance = "high", 
                    Potential = "high", 
                    TechnicalSkillScore = 80, 
                    SoftSkillScore = 95, 
                    LeadershipScore = 88, 
                    EngagementScore = 92, 
                    Strengths = "Habilidades excepcionales de comunicación, análisis estructurado de requerimientos y mediación con clientes.", 
                    Opportunities = "Familiarizarse con herramientas analíticas cuantitativas avanzadas (SQL, Python para datos).", 
                    RiskLevel = "low", 
                    Comments = "Ana Paula ha sido fundamental para destrabar requerimientos del proyecto de Detección de Fraude. Excelente relacionamiento." 
                },
                new PerformanceEvaluation 
                { 
                    Id = 5, 
                    EmployeeId = 123456, // Ana María García López
                    EvaluatorId = 1, // Carlos Pérez
                    EvaluationDate = DateTime.UtcNow, 
                    Period = "Annual 2026", 
                    Performance = "high", 
                    Potential = "high", 
                    TechnicalSkillScore = 96, 
                    SoftSkillScore = 80, 
                    LeadershipScore = 85, 
                    EngagementScore = 90, 
                    Strengths = "Liderazgo técnico intachable, diseño de arquitecturas altamente escalables y resiliencia en situaciones críticas.", 
                    Opportunities = "Simplificar la explicación de arquitecturas para perfiles administrativos y de negocio.", 
                    RiskLevel = "low", 
                    Comments = "Ana María es la columna vertebral del proyecto de Core Bancario. Su visión arquitectónica ha evitado fallos severos." 
                },
                new PerformanceEvaluation 
                { 
                    Id = 6, 
                    EmployeeId = 123643, // Lina Morales Díaz
                    EvaluatorId = 4, // Luis Fernández
                    EvaluationDate = DateTime.UtcNow, 
                    Period = "Annual 2026", 
                    Performance = "medium", 
                    Potential = "medium", 
                    TechnicalSkillScore = 75, 
                    SoftSkillScore = 85, 
                    LeadershipScore = 90, 
                    EngagementScore = 80, 
                    Strengths = "Gran manejo del tiempo, planeación de proyectos complejos y resolución efectiva de conflictos internos.", 
                    Opportunities = "Profundizar en conceptos técnicos y terminología ágil de ingeniería de software.", 
                    RiskLevel = "low", 
                    Comments = "Lina mantiene los sprints en orden y al equipo enfocado. Ha mejorado significativamente la comunicación del equipo." 
                },
                new PerformanceEvaluation 
                { 
                    Id = 7, 
                    EmployeeId = 123529, // Julio Calderón Pineda
                    EvaluatorId = 4, // Luis Fernández
                    EvaluationDate = DateTime.UtcNow, 
                    Period = "Annual 2026", 
                    Performance = "low", 
                    Potential = "medium", 
                    TechnicalSkillScore = 70, 
                    SoftSkillScore = 72, 
                    LeadershipScore = 60, 
                    EngagementScore = 65, 
                    Strengths = "Conocimientos específicos de módulos financieros de SAP y puntualidad en el cumplimiento de tareas.", 
                    Opportunities = "Aumentar sustancialmente la proactividad y adaptabilidad a entornos fuera del ecosistema SAP.", 
                    RiskLevel = "high", 
                    Comments = "Se nota cierta resistencia al cambio en las nuevas tecnologías del proyecto. Necesitamos apoyarlo con mentoring y capacitación." 
                },
                new PerformanceEvaluation 
                { 
                    Id = 8, 
                    EmployeeId = 654321, // Juan Peréz
                    EvaluatorId = 2, // Laura Gómez
                    EvaluationDate = DateTime.UtcNow, 
                    Period = "Annual 2026", 
                    Performance = "high", 
                    Potential = "high", 
                    TechnicalSkillScore = 88, 
                    SoftSkillScore = 82, 
                    LeadershipScore = 78, 
                    EngagementScore = 90, 
                    Strengths = "Excelente rendimiento en desarrollo mobile Android/iOS y rápida adaptación a nuevas APIs.", 
                    Opportunities = "Consolidar las pruebas unitarias y cobertura de tests en el código móvil.", 
                    RiskLevel = "low", 
                    Comments = "Juan ha sido vital para el éxito de la interfaz móvil. Siempre dispuesto a colaborar y con una curva de aprendizaje veloz." 
                },
                new PerformanceEvaluation 
                { 
                    Id = 9, 
                    EmployeeId = 123462, // Miguel Ángel Torres Jiménez
                    EvaluatorId = 5, // Paula Ramírez
                    EvaluationDate = DateTime.UtcNow, 
                    Period = "Annual 2026", 
                    Performance = "high", 
                    Potential = "high", 
                    TechnicalSkillScore = 90, 
                    SoftSkillScore = 92, 
                    LeadershipScore = 95, 
                    EngagementScore = 94, 
                    Strengths = "Visión estratégica sobresaliente, liderazgo inspirador y excelente administración del talento de IT.", 
                    Opportunities = "Fomentar mayor delegación en los líderes técnicos para centrarse en decisiones de alto nivel corporativo.", 
                    RiskLevel = "low", 
                    Comments = "Miguel es un pilar fundamental en la planeación y éxito de los proyectos tecnológicos de la compañía. Liderazgo de excelencia." 
                },
                new PerformanceEvaluation 
                { 
                    Id = 10, 
                    EmployeeId = 12349, // Jose Miguel Ospina
                    EvaluatorId = 2, // Laura Gómez
                    EvaluationDate = DateTime.UtcNow, 
                    Period = "Annual 2026", 
                    Performance = "high", 
                    Potential = "high", 
                    TechnicalSkillScore = 94, 
                    SoftSkillScore = 88, 
                    LeadershipScore = 92, 
                    EngagementScore = 91, 
                    Strengths = "Mentoría ejemplar de ingenieros junior y resolución impecable de problemas complejos en ambientes de producción.", 
                    Opportunities = "Desarrollar habilidades de presentación ejecutiva ante el comité directivo.", 
                    RiskLevel = "low", 
                    Comments = "José Miguel combina solidez técnica sobresaliente con una empatía innata para guiar y hacer crecer a su equipo." 
                }
            );
        }
    }
}
