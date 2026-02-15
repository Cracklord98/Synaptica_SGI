using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ExtraHours.API.Migrations
{
    /// <inheritdoc />
    public partial class ExpandedSchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "account_number",
                table: "employees",
                type: "character varying(50)",
                maxLength: 50,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "bank_name",
                table: "employees",
                type: "character varying(100)",
                maxLength: 100,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "department",
                table: "employees",
                type: "character varying(100)",
                maxLength: 100,
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "joining_date",
                table: "employees",
                type: "timestamp with time zone",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "performance",
                table: "employees",
                type: "character varying(20)",
                maxLength: 20,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "potential",
                table: "employees",
                type: "character varying(20)",
                maxLength: 20,
                nullable: true);

            migrationBuilder.CreateTable(
                name: "marketing_cases",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Client = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Industry = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    Challenge = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    Solution = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    Results = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    Testimonial = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    ProjectValue = table.Column<double>(type: "double precision", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_marketing_cases", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "payroll_concepts",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Code = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    Type = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    IsFixed = table.Column<bool>(type: "boolean", nullable: false),
                    DefaultValue = table.Column<double>(type: "double precision", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_payroll_concepts", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "payroll_periods",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Name = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    StartDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    EndDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    IsClosed = table.Column<bool>(type: "boolean", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_payroll_periods", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "prospects",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Company = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    ContactName = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    Email = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    Phone = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: true),
                    Channel = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    Stage = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    ExpectedValue = table.Column<double>(type: "double precision", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    LastContactDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    Notes = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_prospects", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "vacancies",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Title = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Department = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Location = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Type = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    SalaryMin = table.Column<double>(type: "double precision", nullable: true),
                    SalaryMax = table.Column<double>(type: "double precision", nullable: true),
                    Status = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    Priority = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    Description = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_vacancies", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "payroll_entries",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    employee_id = table.Column<long>(type: "bigint", nullable: false),
                    period_id = table.Column<long>(type: "bigint", nullable: false),
                    TotalEarnings = table.Column<double>(type: "double precision", nullable: false),
                    TotalDeductions = table.Column<double>(type: "double precision", nullable: false),
                    NetSalary = table.Column<double>(type: "double precision", nullable: false),
                    ProcessedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    IsPaid = table.Column<bool>(type: "boolean", nullable: false),
                    PaymentDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_payroll_entries", x => x.id);
                    table.ForeignKey(
                        name: "FK_payroll_entries_employees_employee_id",
                        column: x => x.employee_id,
                        principalTable: "employees",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_payroll_entries_payroll_periods_period_id",
                        column: x => x.period_id,
                        principalTable: "payroll_periods",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "interaction_logs",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    prospect_id = table.Column<long>(type: "bigint", nullable: false),
                    InteractionType = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    Summary = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    InteractionDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    user_id = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_interaction_logs", x => x.id);
                    table.ForeignKey(
                        name: "FK_interaction_logs_prospects_prospect_id",
                        column: x => x.prospect_id,
                        principalTable: "prospects",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_interaction_logs_users_user_id",
                        column: x => x.user_id,
                        principalTable: "users",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "candidates",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Email = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Phone = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: true),
                    Position = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    Stage = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    Rating = table.Column<double>(type: "double precision", nullable: false),
                    Source = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    AppliedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    Notes = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    vacancy_id = table.Column<long>(type: "bigint", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_candidates", x => x.id);
                    table.ForeignKey(
                        name: "FK_candidates_vacancies_vacancy_id",
                        column: x => x.vacancy_id,
                        principalTable: "vacancies",
                        principalColumn: "id");
                });

            migrationBuilder.CreateTable(
                name: "payroll_details",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    payroll_entry_id = table.Column<long>(type: "bigint", nullable: false),
                    concept_id = table.Column<long>(type: "bigint", nullable: false),
                    Value = table.Column<double>(type: "double precision", nullable: false),
                    Note = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_payroll_details", x => x.id);
                    table.ForeignKey(
                        name: "FK_payroll_details_payroll_concepts_concept_id",
                        column: x => x.concept_id,
                        principalTable: "payroll_concepts",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_payroll_details_payroll_entries_payroll_entry_id",
                        column: x => x.payroll_entry_id,
                        principalTable: "payroll_entries",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "job_applications",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    candidate_id = table.Column<long>(type: "bigint", nullable: false),
                    vacancy_id = table.Column<long>(type: "bigint", nullable: false),
                    Status = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    AppliedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    Notes = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_job_applications", x => x.id);
                    table.ForeignKey(
                        name: "FK_job_applications_candidates_candidate_id",
                        column: x => x.candidate_id,
                        principalTable: "candidates",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_job_applications_vacancies_vacancy_id",
                        column: x => x.vacancy_id,
                        principalTable: "vacancies",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "interview_feedbacks",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    application_id = table.Column<long>(type: "bigint", nullable: false),
                    interviewer_id = table.Column<long>(type: "bigint", nullable: false),
                    Score = table.Column<double>(type: "double precision", nullable: false),
                    Comments = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_interview_feedbacks", x => x.id);
                    table.ForeignKey(
                        name: "FK_interview_feedbacks_job_applications_application_id",
                        column: x => x.application_id,
                        principalTable: "job_applications",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_interview_feedbacks_users_interviewer_id",
                        column: x => x.interviewer_id,
                        principalTable: "users",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 12349L,
                columns: new[] { "account_number", "bank_name", "department", "joining_date", "performance", "potential" },
                values: new object[] { null, null, null, null, null, null });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123456L,
                columns: new[] { "account_number", "bank_name", "department", "joining_date", "performance", "potential" },
                values: new object[] { null, null, null, null, null, null });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123462L,
                columns: new[] { "account_number", "bank_name", "department", "joining_date", "performance", "potential" },
                values: new object[] { null, null, null, null, null, null });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123473L,
                columns: new[] { "account_number", "bank_name", "department", "joining_date", "performance", "potential" },
                values: new object[] { null, null, null, null, null, null });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123495L,
                columns: new[] { "account_number", "bank_name", "department", "joining_date", "performance", "potential" },
                values: new object[] { null, null, null, null, null, null });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123525L,
                columns: new[] { "account_number", "bank_name", "department", "joining_date", "performance", "potential" },
                values: new object[] { null, null, null, null, null, null });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123529L,
                columns: new[] { "account_number", "bank_name", "department", "joining_date", "performance", "potential" },
                values: new object[] { null, null, null, null, null, null });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123541L,
                columns: new[] { "account_number", "bank_name", "department", "joining_date", "performance", "potential" },
                values: new object[] { null, null, null, null, null, null });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123643L,
                columns: new[] { "account_number", "bank_name", "department", "joining_date", "performance", "potential" },
                values: new object[] { null, null, null, null, null, null });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 654321L,
                columns: new[] { "account_number", "bank_name", "department", "joining_date", "performance", "potential" },
                values: new object[] { null, null, null, null, null, null });

            migrationBuilder.InsertData(
                table: "payroll_concepts",
                columns: new[] { "id", "Code", "DefaultValue", "IsFixed", "Name", "Type" },
                values: new object[,]
                {
                    { 1L, "SAL_BASE", 0.0, true, "Salario Base", "Devengo" },
                    { 2L, "AUX_TRANS", 162000.0, true, "Auxilio de Transporte", "Devengo" },
                    { 3L, "SS_SALUD", 0.040000000000000001, false, "Salud (Empleado)", "Deducción" },
                    { 4L, "SS_PENSION", 0.040000000000000001, false, "Pensión (Empleado)", "Deducción" }
                });

            migrationBuilder.InsertData(
                table: "prospects",
                columns: new[] { "id", "Channel", "Company", "ContactName", "CreatedAt", "Email", "ExpectedValue", "LastContactDate", "Notes", "Phone", "Stage" },
                values: new object[,]
                {
                    { 1L, "LinkedIn", "Tech Solutions S.A.S", "Roberto Mejía", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "roberto@tech.com", 15000000.0, null, null, "3204561234", "Propuesta" },
                    { 2L, "Referido", "Innovatech", "Laura Sánchez", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "laura@innovatech.co", 8500000.0, null, null, "3157894561", "Contacto inicial" }
                });

            migrationBuilder.InsertData(
                table: "vacancies",
                columns: new[] { "id", "CreatedAt", "Department", "Description", "Location", "Priority", "SalaryMax", "SalaryMin", "Status", "Title", "Type" },
                values: new object[,]
                {
                    { 1L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Tecnología", null, "Bogotá", "high", 12000000.0, 8000000.0, "open", "Senior Full Stack Developer", "Tiempo Completo" },
                    { 2L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Marketing", null, "Remoto", "medium", 6000000.0, 4500000.0, "open", "Digital Marketing Analyst", "Tiempo Completo" }
                });

            migrationBuilder.InsertData(
                table: "candidates",
                columns: new[] { "id", "AppliedAt", "Email", "Name", "Notes", "Phone", "Position", "Rating", "Source", "Stage", "vacancy_id" },
                values: new object[,]
                {
                    { 1L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "carlos.rod@example.com", "Carlos Rodríguez", null, "3001234567", "Senior Full Stack Developer", 4.5, "LinkedIn", "Entrevista técnica", 1L },
                    { 2L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "andrea.mtz@example.com", "Andrea Martínez", null, "3109876543", "Senior Full Stack Developer", 4.2000000000000002, "Referido", "Entrevista RRHH", 1L }
                });

            migrationBuilder.CreateIndex(
                name: "IX_candidates_vacancy_id",
                table: "candidates",
                column: "vacancy_id");

            migrationBuilder.CreateIndex(
                name: "IX_interaction_logs_prospect_id",
                table: "interaction_logs",
                column: "prospect_id");

            migrationBuilder.CreateIndex(
                name: "IX_interaction_logs_user_id",
                table: "interaction_logs",
                column: "user_id");

            migrationBuilder.CreateIndex(
                name: "IX_interview_feedbacks_application_id",
                table: "interview_feedbacks",
                column: "application_id");

            migrationBuilder.CreateIndex(
                name: "IX_interview_feedbacks_interviewer_id",
                table: "interview_feedbacks",
                column: "interviewer_id");

            migrationBuilder.CreateIndex(
                name: "IX_job_applications_candidate_id",
                table: "job_applications",
                column: "candidate_id");

            migrationBuilder.CreateIndex(
                name: "IX_job_applications_vacancy_id",
                table: "job_applications",
                column: "vacancy_id");

            migrationBuilder.CreateIndex(
                name: "IX_payroll_details_concept_id",
                table: "payroll_details",
                column: "concept_id");

            migrationBuilder.CreateIndex(
                name: "IX_payroll_details_payroll_entry_id",
                table: "payroll_details",
                column: "payroll_entry_id");

            migrationBuilder.CreateIndex(
                name: "IX_payroll_entries_employee_id",
                table: "payroll_entries",
                column: "employee_id");

            migrationBuilder.CreateIndex(
                name: "IX_payroll_entries_period_id",
                table: "payroll_entries",
                column: "period_id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "interaction_logs");

            migrationBuilder.DropTable(
                name: "interview_feedbacks");

            migrationBuilder.DropTable(
                name: "marketing_cases");

            migrationBuilder.DropTable(
                name: "payroll_details");

            migrationBuilder.DropTable(
                name: "prospects");

            migrationBuilder.DropTable(
                name: "job_applications");

            migrationBuilder.DropTable(
                name: "payroll_concepts");

            migrationBuilder.DropTable(
                name: "payroll_entries");

            migrationBuilder.DropTable(
                name: "candidates");

            migrationBuilder.DropTable(
                name: "payroll_periods");

            migrationBuilder.DropTable(
                name: "vacancies");

            migrationBuilder.DropColumn(
                name: "account_number",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "bank_name",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "department",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "joining_date",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "performance",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "potential",
                table: "employees");
        }
    }
}
