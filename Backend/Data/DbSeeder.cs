using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Synaptica.API.Model;

namespace Synaptica.API.Data
{
    public static class DbSeeder
    {
        public static async Task SeedDataAsync(AppDbContext context, ILogger logger)
        {
            logger.LogInformation("Verificando si es necesario sembrar datos dummy adicionales...");

            try
            {
                // Asegurar la integridad de las columnas del modelo en PostgreSQL antes de consultar
                try
                {
                    logger.LogInformation("Verificando y agregando dinámicamente columnas de compatibilidad en PostgreSQL...");
                    
                    // Tabla employees
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE employees ADD COLUMN IF NOT EXISTS \"Email\" character varying(150);");
                    
                    // Tabla vacancies
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE vacancies ADD COLUMN IF NOT EXISTS \"Requirements\" character varying(4000);");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE vacancies ADD COLUMN IF NOT EXISTS \"Responsibilities\" character varying(4000);");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE vacancies ADD COLUMN IF NOT EXISTS \"Benefits\" character varying(2000);");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE vacancies ADD COLUMN IF NOT EXISTS \"Skills\" character varying(2000);");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE vacancies ADD COLUMN IF NOT EXISTS \"ExperienceYears\" integer;");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE vacancies ADD COLUMN IF NOT EXISTS \"EducationLevel\" character varying(100);");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE vacancies ADD COLUMN IF NOT EXISTS hiring_manager_id bigint;");

                    // Tabla job_applications
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS \"Stage\" character varying(50);");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS \"Rating\" double precision DEFAULT 0;");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS \"Source\" character varying(100);");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS \"TechnicalScore\" integer DEFAULT 0;");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS \"SoftSkillsScore\" integer DEFAULT 0;");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS \"CulturalFitScore\" integer DEFAULT 0;");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS \"ProblemSolvingScore\" integer DEFAULT 0;");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS \"Strengths\" character varying(1000);");
                    await context.Database.ExecuteSqlRawAsync("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS \"Opportunities\" character varying(1000);");
                    
                    // Tabla candidates - Permitir nulos en columnas que ya no están mapeadas para evitar errores de restricción
                    try { await context.Database.ExecuteSqlRawAsync("ALTER TABLE candidates ALTER COLUMN \"Stage\" DROP NOT NULL;"); } catch {}
                    try { await context.Database.ExecuteSqlRawAsync("ALTER TABLE candidates ALTER COLUMN \"Rating\" DROP NOT NULL;"); } catch {}
                    try { await context.Database.ExecuteSqlRawAsync("ALTER TABLE candidates ALTER COLUMN \"AppliedAt\" DROP NOT NULL;"); } catch {}
                    
                    logger.LogInformation("Columnas de compatibilidad verificadas e integradas correctamente.");
                }
                catch (Exception sqlEx)
                {
                    logger.LogWarning("Error agregando dinámicamente columnas de compatibilidad: {Message}", sqlEx.Message);
                }

                // Corregir horas nulas/cero en proyectos y asignaciones existentes en la base de datos
                try
                {
                    logger.LogInformation("Verificando y corrigiendo horas nulas/cero en proyectos y asignaciones existentes...");
                    
                    var nullBudgetProjects = await context.Projects.Where(p => p.BudgetHours == null || p.BudgetHours == 0).ToListAsync();
                    foreach (var p in nullBudgetProjects)
                    {
                        p.BudgetHours = 120; // Presupuesto por defecto para proyectos antiguos
                    }

                    var nullHoursAssignments = await context.ProjectAssignments.Where(a => a.AssignedHours == null || a.AssignedHours == 0).ToListAsync();
                    foreach (var a in nullHoursAssignments)
                    {
                        a.AssignedHours = 40; // Horas asignadas por defecto para colaboraciones antiguas
                    }

                    if (nullBudgetProjects.Any() || nullHoursAssignments.Any())
                    {
                        await context.SaveChangesAsync();
                        logger.LogInformation("Éxito al corregir horas nulas en proyectos y asignaciones.");
                    }
                }
                catch (Exception fixEx)
                {
                    logger.LogWarning("Error al corregir horas nulas existentes: {Message}", fixEx.Message);
                }

                // 1. --- SEED VACANCIES & CANDIDATES & JOB APPLICATIONS ---
                if (await context.Vacancies.CountAsync() <= 2)
                {
                    logger.LogInformation("Sembrando vacantes, candidatos y postulaciones adicionales...");

                    // Obtener algún mánager para asignarlo como Hiring Manager si existe
                    var manager = await context.Employees.FirstOrDefaultAsync(e => e.manager_id == 1);
                    long? hiringManagerId = manager?.id;

                    var newVacancies = new List<Vacancy>
                    {
                        new Vacancy
                        {
                            Title = "Lead Data Engineer",
                            Department = "Ingeniería de Datos",
                            Location = "Bogotá / Híbrido",
                            Type = "Tiempo Completo",
                            SalaryMin = 12000000,
                            SalaryMax = 16000000,
                            Status = "open",
                            Priority = "high",
                            CreatedAt = DateTime.UtcNow.AddDays(-20),
                            Description = "Buscamos un Ingeniero de Datos Líder para estructurar nuestros pipelines de Big Data en AWS y Azure, garantizando la escalabilidad y gobierno de la información de nuestros principales clientes financieros.",
                            Requirements = "[\"Experiencia de 5+ años en Spark, Hadoop y ETLs complejas.\",\"Dominio experto de Python, Scala o Java.\",\"Conocimiento sólido en arquitecturas Data Lake y Data Warehouse en la nube (Databricks, Snowflake).\",\"Liderazgo técnico de equipos medianos.\"]",
                            Responsibilities = "[\"Diseñar y optimizar la arquitectura del Data Lake de la compañía.\",\"Asegurar el cumplimiento de los Acuerdos de Nivel de Servicio (SLAs) de los datos.\",\"Guiar y realizar mentoría a ingenieros de datos junior y mid.\",\"Establecer buenas prácticas de CI/CD para flujos de datos.\"]",
                            Benefits = "[\"Medicina prepagada al 100%.\",\"Bonos semestrales por desempeño.\",\"Presupuesto anual para certificaciones y capacitaciones.\",\"Día de cumpleaños libre y viernes flexible.\"]",
                            Skills = "[\"Python\",\"Spark\",\"Databricks\",\"AWS\",\"SQL\",\"Terraform\"]",
                            ExperienceYears = 5,
                            EducationLevel = "Profesional / Especialización",
                            HiringManagerId = hiringManagerId
                        },
                        new Vacancy
                        {
                            Title = "Especialista Machine Learning & IA",
                            Department = "Inteligencia Artificial",
                            Location = "Remoto",
                            Type = "Tiempo Completo",
                            SalaryMin = 10000000,
                            SalaryMax = 14000000,
                            Status = "open",
                            Priority = "high",
                            CreatedAt = DateTime.UtcNow.AddDays(-15),
                            Description = "Únete a nuestro equipo de innovación para diseñar, entrenar y desplegar modelos predictivos y de procesamiento de lenguaje natural aplicados a la detección de fraude y optimización de crédito en tiempo real.",
                            Requirements = "[\"3+ años de experiencia práctica en proyectos de Machine Learning e Inteligencia Artificial.\",\"Dominio avanzado de TensorFlow, PyTorch y Scikit-learn.\",\"Experiencia con MLOps (MLflow, Kubeflow, SageMaker).\",\"Fuertes bases matemáticas y estadísticas.\"]",
                            Responsibilities = "[\"Desarrollar y productivizar modelos predictivos para detección de anomalías transaccionales.\",\"Colaborar con ingenieros de datos para integrar modelos en pipelines de producción.\",\"Mantener y monitorear la salud y precisión de los modelos en producción.\",\"Evaluar e investigar tecnologías de IA de vanguardia para su adopción.\"]",
                            Benefits = "[\"Trabajo 100% remoto con subsidio de conectividad.\",\"Clases de inglés y coaching semanales.\",\"Acceso a clusters de GPUs de alto rendimiento.\",\"Seguro de vida grupal.\"]",
                            Skills = "[\"TensorFlow\",\"PyTorch\",\"Python\",\"MLOps\",\"SageMaker\",\"DVC\"]",
                            ExperienceYears = 3,
                            EducationLevel = "Profesional",
                            HiringManagerId = hiringManagerId
                        },
                        new Vacancy
                        {
                            Title = "Diseñador UI/UX Senior",
                            Department = "Diseño de Producto",
                            Location = "Medellín / Híbrido",
                            Type = "Tiempo Completo",
                            SalaryMin = 6500000,
                            SalaryMax = 8500000,
                            Status = "open",
                            Priority = "medium",
                            CreatedAt = DateTime.UtcNow.AddDays(-12),
                            Description = "Buscamos un Diseñador UI/UX apasionado por crear experiencias digitales hermosas, funcionales y accesibles. Liderarás el sistema de diseño de nuestra plataforma Synaptica ONE.",
                            Requirements = "[\"4+ años de experiencia como UI/UX Designer en productos web y móviles.\",\"Portafolio sobresaliente que demuestre la resolución de problemas de interacción complejos.\",\"Dominio avanzado de Figma y herramientas de prototipado.\",\"Experiencia implementando sistemas de diseño y cumplimiento WCAG.\"]",
                            Responsibilities = "[\"Liderar la conceptualización visual y de experiencia de usuario de nuestros nuevos módulos.\",\"Realizar pruebas de usabilidad y entrevistas con usuarios reales.\",\"Construir, documentar y escalar el UI Kit y Design System corporativo en Figma.\",\"Trabajar estrechamente con el equipo de frontend para asegurar la fidelidad del diseño.\"]",
                            Benefits = "[\"Días de descanso adicionales por antigüedad.\",\"Acceso a plataformas educativas premium (Platzi/Coursera).\",\"Subsidio para compra de silla ergonómica y monitor.\",\"Convenios recreativos con cajas de compensación.\"]",
                            Skills = "[\"Figma\",\"Prototipado\",\"User Research\",\"Design Systems\",\"Accessibility\",\"Wireframing\"]",
                            ExperienceYears = 4,
                            EducationLevel = "Profesional / Tecnólogo",
                            HiringManagerId = hiringManagerId
                        },
                        new Vacancy
                        {
                            Title = "Desarrollador React Junior",
                            Department = "Tecnología",
                            Location = "Bogotá / Presencial",
                            Type = "Tiempo Completo",
                            SalaryMin = 3500000,
                            SalaryMax = 4800000,
                            Status = "open",
                            Priority = "low",
                            CreatedAt = DateTime.UtcNow.AddDays(-5),
                            Description = "Buscamos un talento entusiasta que desee acelerar su carrera en desarrollo de software, apoyando la evolución de nuestras aplicaciones web empresariales construidas en React, Vite y SCSS.",
                            Requirements = "[\"Conocimientos sólidos en JavaScript (ES6+), HTML5 y CSS3/SASS.\",\"Experiencia básica o proyectos personales creados con React.\",\"Manejo de Git e interés por aprender metodologías ágiles.\",\"Proactividad, deseo de aprender y trabajar en equipo.\"]",
                            Responsibilities = "[\"Desarrollar y maquetar componentes visuales reutilizables.\",\"Corregir bugs de interfaz y mejorar la responsividad de las pantallas existentes.\",\"Escribir pruebas unitarias básicas para componentes React.\",\"Participar activamente en las ceremonias ágiles y revisiones de código.\"]",
                            Benefits = "[\"Plan de carrera y mentoría personalizada con desarrolladores senior.\",\"Viernes de pizza y aprendizaje.\",\"Oportunidad de pasar a modalidad híbrida tras los primeros 3 meses.\",\"Seguro dental adicional.\"]",
                            Skills = "[\"React\",\"JavaScript\",\"CSS3\",\"SASS\",\"Git\",\"Bootstrap\"]",
                            ExperienceYears = 1,
                            EducationLevel = "Técnico / Tecnólogo / Profesional",
                            HiringManagerId = hiringManagerId
                        },
                        new Vacancy
                        {
                            Title = "Scrum Master / Agile Coach",
                            Department = "Operaciones",
                            Location = "Remoto",
                            Type = "Tiempo Completo",
                            SalaryMin = 7500000,
                            SalaryMax = 9500000,
                            Status = "open",
                            Priority = "medium",
                            CreatedAt = DateTime.UtcNow.AddDays(-8),
                            Description = "Buscamos un Scrum Master con fuertes habilidades de facilitación y coaching para guiar a 3 equipos de desarrollo en la adopción de Scrum y Kanban, removiendo impedimentos y potenciando la velocidad del equipo.",
                            Requirements = "[\"Certificación vigente como Scrum Master (CSM o PSM I).\",\"3+ años de experiencia desempeñando el rol en empresas de tecnología.\",\"Experiencia en la administración y optimización de tableros Jira/Confluence.\",\"Excelentes habilidades de comunicación y resolución de conflictos.\"]",
                            Responsibilities = "[\"Facilitar las reuniones diarias, planificación de sprint, retrospectivas y revisiones.\",\"Ayudar al Product Owner a mantener un backlog saludable y priorizado.\",\"Identificar, rastrear y remover bloqueos que afecten la entrega del equipo.\",\"Promover métricas ágiles (Velocity, Burndown, Lead Time) para la mejora continua.\"]",
                            Benefits = "[\"Subsidio mensual para coworking local.\",\"15 días de vacaciones pagas más 3 días flotantes al año.\",\"Seguro médico internacional.\",\"Bono anual de conectividad.\"]",
                            Skills = "[\"Scrum\",\"Kanban\",\"Jira\",\"Agile Metrics\",\"Facilitation\",\"Conflict Resolution\"]",
                            ExperienceYears = 3,
                            EducationLevel = "Profesional",
                            HiringManagerId = hiringManagerId
                        }
                    };

                    await context.Vacancies.AddRangeAsync(newVacancies);
                    await context.SaveChangesAsync();

                    // Sembrar Candidatos
                    var newCandidates = new List<Candidate>
                    {
                        new Candidate { Name = "Mateo Gómez Alzate", Email = "mateo.gomez@gmail.com", Phone = "3154567890", Position = "Lead Data Engineer" },
                        new Candidate { Name = "Valentina Restrepo Villa", Email = "val.restrepo@outlook.com", Phone = "3004896752", Position = "Lead Data Engineer" },
                        new Candidate { Name = "Santiago Castro Restrepo", Email = "santiago.castro@yahoo.com", Phone = "3109854721", Position = "Especialista Machine Learning & IA" },
                        new Candidate { Name = "Mariana Palacio Holguín", Email = "mariana.palacio@gmail.com", Phone = "3217489563", Position = "Diseñador UI/UX Senior" },
                        new Candidate { Name = "Sebastián Ortiz Cadavid", Email = "seb.ortiz@outlook.com", Phone = "3146958471", Position = "Desarrollador React Junior" },
                        new Candidate { Name = "Camila Londoño Pérez", Email = "camila.londono@gmail.com", Phone = "3127896541", Position = "Desarrollador React Junior" },
                        new Candidate { Name = "Nicolás Urrego Arango", Email = "nicolas.urrego@gmail.com", Phone = "3014569875", Position = "Scrum Master / Agile Coach" },
                        new Candidate { Name = "Daniela Bedoya Correa", Email = "daniela.bedoya@yahoo.com", Phone = "3189568472", Position = "Scrum Master / Agile Coach" }
                    };

                    await context.Candidates.AddRangeAsync(newCandidates);
                    await context.SaveChangesAsync();

                    // Sembrar Job Applications conectándolos
                    var vacanciesList = await context.Vacancies.ToListAsync();
                    var candidatesList = await context.Candidates.ToListAsync();

                    var apps = new List<JobApplication>();
                    int appIdCounter = 3; // Empezar después de las 2 iniciales

                    foreach (var cand in candidatesList)
                    {
                        if (cand.Id <= 2) continue; // Saltar candidatos iniciales

                        // Encontrar la vacante adecuada
                        var vac = vacanciesList.FirstOrDefault(v => v.Title == cand.Position);
                        if (vac != null)
                        {
                            var rnd = new Random((int)cand.Id);
                            string[] stages = { "Postulación", "Entrevista RRHH", "Prueba técnica", "Entrevista técnica", "Oferta", "Contratado", "Rechazado" };
                            string stage = stages[rnd.Next(stages.Length)];
                            
                            string[] sources = { "LinkedIn", "Referido", "Indeed", "Web" };
                            string source = sources[rnd.Next(sources.Length)];

                            int techScore = rnd.Next(75, 100);
                            int softScore = rnd.Next(80, 98);
                            int cultScore = rnd.Next(78, 95);
                            int probScore = rnd.Next(82, 98);
                            double rating = Math.Round((techScore + softScore + cultScore + probScore) / 80.0, 1);

                            apps.Add(new JobApplication
                            {
                                Id = appIdCounter++,
                                CandidateId = cand.Id,
                                VacancyId = vac.Id,
                                Stage = stage,
                                Rating = rating,
                                Source = source,
                                AppliedAt = DateTime.UtcNow.AddDays(-rnd.Next(1, 15)),
                                TechnicalScore = techScore,
                                SoftSkillsScore = softScore,
                                CulturalFitScore = cultScore,
                                ProblemSolvingScore = probScore,
                                Notes = $"Candidato evaluado para la posición de {vac.Title}. Demuestra un perfil muy sólido.",
                                Strengths = "Liderazgo técnico proactivo, fuerte dominio de arquitectura en nube y gran fluidez de comunicación.",
                                Opportunities = "Profundizar en metodologías DevOps y automatización avanzada de pruebas unitarias."
                            });
                        }
                    }

                    await context.JobApplications.AddRangeAsync(apps);
                    await context.SaveChangesAsync();
                }

                // 2. --- SEED PROSPECTS & CUSTOMER CRM DATA ---
                if (await context.Prospects.CountAsync() <= 2)
                {
                    logger.LogInformation("Sembrando prospectos de ventas y CRM adicionales...");

                    var newProspects = new List<Prospect>
                    {
                        new Prospect
                        {
                            Company = "Claro Colombia S.A.",
                            ContactName = "María Camila Restrepo",
                            Email = "mrestrepo@claro.com.co",
                            Phone = "3154897512",
                            Channel = "LinkedIn",
                            Stage = "Propuesta",
                            ExpectedValue = 45000000,
                            CreatedAt = DateTime.UtcNow.AddDays(-15),
                            LastContactDate = DateTime.UtcNow.AddDays(-2),
                            Notes = "Interesados en un portal de analítica de clientes y retención en tiempo real usando modelos de Machine Learning. Se envió propuesta técnica y económica de fase 1."
                        },
                        new Prospect
                        {
                            Company = "Grupo Aval Tecnología",
                            ContactName = "Julián Andrés Toro",
                            Email = "jtoro@grupoaval.com",
                            Phone = "3104561239",
                            Channel = "Referido",
                            Stage = "Negociación",
                            ExpectedValue = 95000000,
                            CreatedAt = DateTime.UtcNow.AddDays(-30),
                            LastContactDate = DateTime.UtcNow.AddDays(-1),
                            Notes = "Contrato macro para la implementación del SGI Synaptica ONE adaptado a su infraestructura multi-banco. En revisión legal de términos de protección de datos y SLAs."
                        },
                        new Prospect
                        {
                            Company = "Ecopetrol S.A. Dirección IT",
                            ContactName = "Mauricio Cárdenas",
                            Email = "mcardenas@ecopetrol.com.co",
                            Phone = "3214569871",
                            Channel = "Eventos",
                            Stage = "Contacto inicial",
                            ExpectedValue = 180000000,
                            CreatedAt = DateTime.UtcNow.AddDays(-5),
                            LastContactDate = DateTime.UtcNow.AddDays(-4),
                            Notes = "Primer contacto en el congreso de ANDICOM. Interesados en modernización de su Data Lake corporativo y flujos de integración analítica en AWS. Agendada demo para la próxima semana."
                        },
                        new Prospect
                        {
                            Company = "Rappi S.A.S.",
                            ContactName = "Simón Borrero",
                            Email = "s.borrero@rappi.com",
                            Phone = "3007896542",
                            Channel = "LinkedIn",
                            Stage = "Cerrado ganado",
                            ExpectedValue = 65000000,
                            CreatedAt = DateTime.UtcNow.AddDays(-45),
                            LastContactDate = DateTime.UtcNow.AddDays(-10),
                            Notes = "Proyecto adjudicado y firmado. Consultoría estratégica de DataOps para el equipo regional de catalogación inteligente. Inicio pactado para el próximo mes."
                        },
                        new Prospect
                        {
                            Company = "Seguros Sura Colombia",
                            ContactName = "Patricia Restrepo Londoño",
                            Email = "prestrepol@sura.com.co",
                            Phone = "3014568725",
                            Channel = "Referido",
                            Stage = "Cerrado ganado",
                            ExpectedValue = 88000000,
                            CreatedAt = DateTime.UtcNow.AddDays(-60),
                            LastContactDate = DateTime.UtcNow.AddDays(-8),
                            Notes = "Contrato firmado para el desarrollo del módulo ML de cotización predictiva de pólizas vehiculares. Proyecto en desarrollo activo."
                        },
                        new Prospect
                        {
                            Company = "Grupo Nutresa",
                            ContactName = "Diego Alejandro Muñoz",
                            Email = "dmunoz@nutresa.com.co",
                            Phone = "3127896541",
                            Channel = "Google Ads",
                            Stage = "Calificado",
                            ExpectedValue = 35000000,
                            CreatedAt = DateTime.UtcNow.AddDays(-10),
                            LastContactDate = DateTime.UtcNow.AddDays(-3),
                            Notes = "Prospecto captado por campaña web. Reunión de levantamiento realizada. Requieren integración de dashboards analíticos en Power BI conectados a SAP Viya."
                        },
                        new Prospect
                        {
                            Company = "Alpina Productos Alimenticios",
                            ContactName = "Liliana María Henao",
                            Email = "lhenao@alpina.com",
                            Phone = "3184569852",
                            Channel = "Email Marketing",
                            Stage = "Propuesta",
                            ExpectedValue = 28000000,
                            CreatedAt = DateTime.UtcNow.AddDays(-18),
                            LastContactDate = DateTime.UtcNow.AddDays(-5),
                            Notes = "Interesados en consultoría de Gobierno de Datos y auditoría de calidad de datos maestros. Se envió propuesta económica por 240 horas de consultoría consultiva."
                        },
                        new Prospect
                        {
                            Company = "Bancolombia Pymes Corporativo",
                            ContactName = "Andrés Felipe Giraldo",
                            Email = "afgiraldo@bancolombia.com.co",
                            Phone = "3147859612",
                            Channel = "LinkedIn",
                            Stage = "Negociación",
                            ExpectedValue = 55000000,
                            CreatedAt = DateTime.UtcNow.AddDays(-25),
                            LastContactDate = DateTime.UtcNow.AddDays(-2),
                            Notes = "Propuesta de valor presentada y pre-aprobada por el comité técnico. En revisión de pólizas de cumplimiento con el departamento de compras."
                        }
                    };

                    await context.Prospects.AddRangeAsync(newProspects);
                    await context.SaveChangesAsync();
                }

                // 3. --- SEED PROJECTS & ACTIVITIES & ASSIGNMENTS ---
                if (await context.Projects.CountAsync() <= 4)
                {
                    logger.LogInformation("Sembrando proyectos y asignaciones adicionales...");

                    var newProjects = new List<Project>
                    {
                        new Project
                        {
                            Name = "SGI Synaptica Portal 2026",
                            Description = "Desarrollo evolutivo del portal interno SGI para dar cumplimiento a toda la normativa laboral, tributaria e integral de 2026 en Colombia.",
                            Status = "InProgress",
                            ClientName = "Synaptica Co",
                            StartDate = DateTime.SpecifyKind(new DateTime(2026, 1, 10), DateTimeKind.Utc),
                            BudgetHours = 600,
                            CreatedAt = DateTime.UtcNow.AddDays(-140),
                            UpdatedAt = DateTime.UtcNow
                        },
                        new Project
                        {
                            Name = "Migración AWS Ecopetrol",
                            Description = "Migración a la nube AWS del sistema de Big Data corporativo de Ecopetrol, incluyendo re-arquitectura de pipelines y despliegue de IaC mediante Terraform.",
                            Status = "Planning",
                            ClientName = "Ecopetrol S.A.",
                            StartDate = DateTime.SpecifyKind(new DateTime(2026, 6, 15), DateTimeKind.Utc),
                            BudgetHours = 1200,
                            CreatedAt = DateTime.UtcNow.AddDays(-20),
                            UpdatedAt = DateTime.UtcNow
                        },
                        new Project
                        {
                            Name = "Analítica Predictiva Claro",
                            Description = "Implementación del modelo predictivo de rotación de clientes (Churn) en tiempo real con dashboards analíticos avanzados para la dirección comercial.",
                            Status = "InProgress",
                            ClientName = "Claro Colombia S.A.",
                            StartDate = DateTime.SpecifyKind(new DateTime(2026, 2, 1), DateTimeKind.Utc),
                            BudgetHours = 800,
                            CreatedAt = DateTime.UtcNow.AddDays(-100),
                            UpdatedAt = DateTime.UtcNow
                        },
                        new Project
                        {
                            Name = "CRM Integrado Grupo Aval",
                            Description = "Integración completa de flujos de leads del CRM corporativo multi-marca, conectando canales digitales y de campañas.",
                            Status = "Completed",
                            ClientName = "Grupo Aval",
                            StartDate = DateTime.SpecifyKind(new DateTime(2025, 8, 1), DateTimeKind.Utc),
                            EndDate = DateTime.SpecifyKind(new DateTime(2026, 1, 30), DateTimeKind.Utc),
                            BudgetHours = 450,
                            CreatedAt = DateTime.UtcNow.AddDays(-200),
                            UpdatedAt = DateTime.UtcNow
                        }
                    };

                    await context.Projects.AddRangeAsync(newProjects);
                    await context.SaveChangesAsync();

                    // Asignar empleados
                    var projects = await context.Projects.ToListAsync();
                    var employees = await context.Employees.ToListAsync();

                    var newAssignments = new List<ProjectAssignment>
                    {
                        // Asignaciones para SGI Synaptica Portal 2026
                        new ProjectAssignment { ProjectId = projects[4].Id, EmployeeId = 123473, Role = "Full Stack Developer", StartDate = DateTime.SpecifyKind(new DateTime(2026, 1, 10), DateTimeKind.Utc), AssignedHours = 120, IsActive = true, CreatedAt = DateTime.UtcNow },
                        new ProjectAssignment { ProjectId = projects[4].Id, EmployeeId = 123541, Role = "QA Tester", StartDate = DateTime.SpecifyKind(new DateTime(2026, 1, 15), DateTimeKind.Utc), AssignedHours = 80, IsActive = true, CreatedAt = DateTime.UtcNow },
                        new ProjectAssignment { ProjectId = projects[4].Id, EmployeeId = 123643, Role = "Project Manager", StartDate = DateTime.SpecifyKind(new DateTime(2026, 1, 10), DateTimeKind.Utc), AssignedHours = 160, IsActive = true, CreatedAt = DateTime.UtcNow },
                        
                        // Asignaciones para AWS Ecopetrol
                        new ProjectAssignment { ProjectId = projects[5].Id, EmployeeId = 123495, Role = "Cloud Architect / DevOps", StartDate = DateTime.SpecifyKind(new DateTime(2026, 6, 15), DateTimeKind.Utc), AssignedHours = 180, IsActive = true, CreatedAt = DateTime.UtcNow },
                        new ProjectAssignment { ProjectId = projects[5].Id, EmployeeId = 123456, Role = "Principal Architect", StartDate = DateTime.SpecifyKind(new DateTime(2026, 6, 15), DateTimeKind.Utc), AssignedHours = 200, IsActive = true, CreatedAt = DateTime.UtcNow },

                        // Asignaciones para Claro Predictiva
                        new ProjectAssignment { ProjectId = projects[6].Id, EmployeeId = 123525, Role = "Data Scientist", StartDate = DateTime.SpecifyKind(new DateTime(2026, 2, 1), DateTimeKind.Utc), AssignedHours = 150, IsActive = true, CreatedAt = DateTime.UtcNow },
                        new ProjectAssignment { ProjectId = projects[6].Id, EmployeeId = 12349, Role = "Technical Lead", StartDate = DateTime.SpecifyKind(new DateTime(2026, 2, 1), DateTimeKind.Utc), AssignedHours = 140, IsActive = true, CreatedAt = DateTime.UtcNow }
                    };

                    await context.ProjectAssignments.AddRangeAsync(newAssignments);
                    await context.SaveChangesAsync();
                }

                // 4. --- SEED ACTIVITIES ---
                if (await context.Activities.CountAsync() <= 4)
                {
                    logger.LogInformation("Sembrando actividades adicionales para el gantt y tableros...");

                    var projects = await context.Projects.ToListAsync();
                    var fixedDate = DateTime.SpecifyKind(new DateTime(2026, 3, 1), DateTimeKind.Utc);

                    var newActivities = new List<Activity>
                    {
                        // SGI Synaptica Portal 2026 (Project ID 5)
                        new Activity { ProjectId = projects[4].Id, EmployeeId = 123473, Title = "Actualizar divisor 210", Description = "Implementar divisor de jornada laboral de 42 horas en los cálculos de nómina de horas extra.", ActivityType = "Development", ScheduledDate = fixedDate.AddDays(5), EstimatedHours = 12, ActualHours = 12, Status = "Completed", Priority = "Critical", CompletedDate = fixedDate.AddDays(7), CreatedAt = fixedDate, UpdatedAt = DateTime.UtcNow },
                        new Activity { ProjectId = projects[4].Id, EmployeeId = 123473, Title = "Agregar interruptor Reforma 2026", Description = "Diseñar e implementar en el frontend un toggle que permita alternar dinámicamente el cálculo de horas extra entre el esquema Ley 50 y la nueva Reforma 2026.", ActivityType = "Development", ScheduledDate = fixedDate.AddDays(12), EstimatedHours = 16, ActualHours = 8, Status = "In Progress", Priority = "High", CreatedAt = fixedDate, UpdatedAt = DateTime.UtcNow },
                        new Activity { ProjectId = projects[4].Id, EmployeeId = 123541, Title = "Diseño de plan de pruebas SGI", Description = "Elaborar casos de prueba rigurosos para validar los cálculos financieros en escenarios pre y post reforma.", ActivityType = "QA", ScheduledDate = fixedDate.AddDays(15), EstimatedHours = 8, ActualHours = 8, Status = "Completed", Priority = "Medium", CompletedDate = fixedDate.AddDays(16), CreatedAt = fixedDate, UpdatedAt = DateTime.UtcNow },
                        new Activity { ProjectId = projects[4].Id, EmployeeId = 123643, Title = "Alineamiento y cierre de sprint", Description = "Coordinar retrospectiva, revisar métricas de velocidad y consolidar reportes para la dirección general.", ActivityType = "Management", ScheduledDate = fixedDate.AddDays(25), EstimatedHours = 4, ActualHours = 0, Status = "Pending", Priority = "Low", CreatedAt = fixedDate, UpdatedAt = DateTime.UtcNow },

                        // AWS Ecopetrol (Project ID 6)
                        new Activity { ProjectId = projects[5].Id, EmployeeId = 123495, Title = "Estructurar IaC Terraform", Description = "Definir módulos principales para recursos VPC, EKS, RDS y S3 en AWS.", ActivityType = "Architecture", ScheduledDate = fixedDate.AddDays(30), EstimatedHours = 24, ActualHours = 0, Status = "Pending", Priority = "High", CreatedAt = fixedDate, UpdatedAt = DateTime.UtcNow },
                        new Activity { ProjectId = projects[5].Id, EmployeeId = 123456, Title = "Definición técnica de migración", Description = "Aprobar el blueprint de arquitectura final y definir el plan de corte y transición (Cutover Plan) minimizando downtime.", ActivityType = "Architecture", ScheduledDate = fixedDate.AddDays(10), EstimatedHours = 16, ActualHours = 16, Status = "Completed", Priority = "Critical", CompletedDate = fixedDate.AddDays(12), CreatedAt = fixedDate, UpdatedAt = DateTime.UtcNow },

                        // Claro Predictiva (Project ID 7)
                        new Activity { ProjectId = projects[6].Id, EmployeeId = 123525, Title = "Entrenar XGBoost Churn Model", Description = "Entrenar modelo predictivo con datos históricos transaccionales de telecomunicaciones, buscando un AUC > 0.85.", ActivityType = "DataScience", ScheduledDate = fixedDate.AddDays(8), EstimatedHours = 32, ActualHours = 28, Status = "In Progress", Priority = "High", CreatedAt = fixedDate, UpdatedAt = DateTime.UtcNow },
                        new Activity { ProjectId = projects[6].Id, EmployeeId = 12349, Title = "Revisión técnica de APIs Churn", Description = "Supervisar e integrar las APIs REST que exponen las predicciones de rotación en el CRM corporativo.", ActivityType = "Development", ScheduledDate = fixedDate.AddDays(14), EstimatedHours = 8, ActualHours = 8, Status = "Completed", Priority = "Medium", CompletedDate = fixedDate.AddDays(15), CreatedAt = fixedDate, UpdatedAt = DateTime.UtcNow }
                    };

                    await context.Activities.AddRangeAsync(newActivities);
                    await context.SaveChangesAsync();
                }

                // 5. --- SEED EXTRA HOURS ENTRIES (IN 2026 SCENARIOS) ---
                if (await context.ExtraHours.CountAsync() <= 6)
                {
                    logger.LogInformation("Sembrando horas extra adicionales con cálculos financieros exactos de 2026...");

                    var employees = await context.Employees.ToListAsync();
                    var config = await context.ExtraHoursConfigs.FirstOrDefaultAsync(c => c.id == 1);
                    var projects = await context.Projects.ToListAsync();

                    if (config != null && employees.Any())
                    {
                        var newExtraHours = new List<ExtraHour>();
                        var random = new Random(2026);

                        // Crear 10 entradas bien calculadas para diferentes empleados en 2026
                        for (int i = 0; i < 10; i++)
                        {
                            // Seleccionar un empleado de manera balanceada
                            var emp = employees[i % employees.Count];
                            
                            // Fechas repartidas entre Marzo y Mayo 2026
                            var date = DateTime.SpecifyKind(new DateTime(2026, random.Next(3, 6), random.Next(1, 28)), DateTimeKind.Utc);
                            
                            // Determinar si es fin de semana (Sábado o Domingo)
                            bool isHoliday = date.DayOfWeek == DayOfWeek.Saturday || date.DayOfWeek == DayOfWeek.Sunday;

                            // Definir las horas trabajadas
                            double diurnalHours = 0;
                            double nocturnalHours = 0;
                            double diurnalHolidayHours = 0;
                            double nocturnalHolidayHours = 0;

                            // Definir intervalos realistas
                            TimeSpan start;
                            TimeSpan end;
                            string obs;

                            if (i % 3 == 0) // Guardia Diurna
                            {
                                start = new TimeSpan(17, 0, 0);
                                end = new TimeSpan(20, 0, 0);
                                obs = "Despliegue y soporte de release v2.4.1";
                                if (isHoliday) diurnalHolidayHours = 3;
                                else diurnalHours = 3;
                            }
                            else if (i % 3 == 1) // Guardia Nocturna
                            {
                                start = new TimeSpan(19, 0, 0);
                                end = new TimeSpan(22, 0, 0);
                                obs = "Monitoreo y optimización de base de datos en ventana de bajo tráfico";
                                if (isHoliday)
                                {
                                    diurnalHolidayHours = 0; // Dependiendo de la hora límite nocturna (19:00 en 2026)
                                    nocturnalHolidayHours = 3;
                                }
                                else
                                {
                                    diurnalHours = 0;
                                    nocturnalHours = 3;
                                }
                            }
                            else // Guardia mixta
                            {
                                start = new TimeSpan(18, 0, 0);
                                end = new TimeSpan(21, 0, 0);
                                obs = "Atención a incidente crítico de red y servicios AWS";
                                if (isHoliday)
                                {
                                    diurnalHolidayHours = 1;
                                    nocturnalHolidayHours = 2;
                                }
                                else
                                {
                                    diurnalHours = 1;
                                    nocturnalHours = 2;
                                }
                            }

                            double totalHours = diurnalHours + nocturnalHours + diurnalHolidayHours + nocturnalHolidayHours;

                            // Calcular el divisor dinámico para el año 2026 (Transición el 15 de julio de 2026)
                            // Si la fecha es antes del 15 de julio de 2026, el divisor es 220. Si es después, 210.
                            double divisor = date >= new DateTime(2026, 7, 15) ? 210.0 : 220.0;
                            double hourValue = (emp.salary ?? 0.0) / divisor;

                            // Aplicar multiplicadores
                            double dAmount = diurnalHours * hourValue * config.diurnalMultiplier;
                            double nAmount = nocturnalHours * hourValue * config.nocturnalMultiplier;
                            double dhAmount = diurnalHolidayHours * hourValue * config.diurnalHolidayMultiplier;
                            double nhAmount = nocturnalHolidayHours * hourValue * config.nocturnalHolidayMultiplier;
                            double totalAmount = dAmount + nAmount + dhAmount + nhAmount;

                            // Seleccionar un proyecto opcional
                            long? projId = null;
                            if (projects.Count > i % projects.Count)
                            {
                                projId = projects[i % projects.Count].Id;
                            }

                            newExtraHours.Add(new ExtraHour
                            {
                                id = emp.id,
                                date = date,
                                startTime = start,
                                endTime = end,
                                diurnal = diurnalHours,
                                nocturnal = nocturnalHours,
                                diurnalHoliday = diurnalHolidayHours,
                                nocturnalHoliday = nocturnalHolidayHours,
                                extraHours = totalHours,
                                diurnalAmount = Math.Round(dAmount, 2),
                                nocturnalAmount = Math.Round(nAmount, 2),
                                diurnalHolidayAmount = Math.Round(dhAmount, 2),
                                nocturnalHolidayAmount = Math.Round(nhAmount, 2),
                                totalAmount = Math.Round(totalAmount, 2),
                                observations = obs,
                                approved = random.Next(10) < 7, // 70% aprobadas
                                ApprovedByManagerId = random.Next(10) < 7 ? 1 : null,
                                ProjectId = projId
                            });
                        }

                        await context.ExtraHours.AddRangeAsync(newExtraHours);
                        await context.SaveChangesAsync();
                    }
                }

                logger.LogInformation("¡Sembrado de datos adicionales completado de forma exitosa!");
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Error crítico durante la siembra de datos dummy: {Message}", ex.Message);
            }
        }
    }
}
