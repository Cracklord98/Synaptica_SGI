using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ExtraHours.API.Migrations
{
    /// <inheritdoc />
    public partial class InitialSetup : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ArticlePoints",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Title = table.Column<string>(type: "text", nullable: true),
                    Content = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ArticlePoints", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "articles",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Title = table.Column<string>(type: "text", nullable: true),
                    Introduction = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_articles", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "extra_hours_config",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    weeklyExtraHoursLimit = table.Column<double>(type: "double precision", nullable: false),
                    diurnalMultiplier = table.Column<double>(type: "double precision", nullable: false),
                    nocturnalMultiplier = table.Column<double>(type: "double precision", nullable: false),
                    diurnalHolidayMultiplier = table.Column<double>(type: "double precision", nullable: false),
                    nocturnalHolidayMultiplier = table.Column<double>(type: "double precision", nullable: false),
                    diurnalStart = table.Column<TimeSpan>(type: "time", nullable: false),
                    diurnalEnd = table.Column<TimeSpan>(type: "time", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_extra_hours_config", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "projects",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    name = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    description = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    client_name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    start_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    end_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    status = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    budget_hours = table.Column<double>(type: "double precision", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_projects", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "users",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    email = table.Column<string>(type: "text", nullable: false),
                    name = table.Column<string>(type: "text", nullable: false),
                    password = table.Column<string>(type: "text", nullable: false),
                    role = table.Column<string>(type: "text", nullable: false),
                    username = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_users", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "managers",
                columns: table => new
                {
                    manager_id = table.Column<long>(type: "bigint", nullable: false),
                    manager_name = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_managers", x => x.manager_id);
                    table.ForeignKey(
                        name: "FK_managers_users_manager_id",
                        column: x => x.manager_id,
                        principalTable: "users",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "employees",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false),
                    name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    position = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    salary = table.Column<double>(type: "double precision", nullable: true),
                    manager_id = table.Column<long>(type: "bigint", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_employees", x => x.id);
                    table.ForeignKey(
                        name: "FK_employees_managers_manager_id",
                        column: x => x.manager_id,
                        principalTable: "managers",
                        principalColumn: "manager_id",
                        onDelete: ReferentialAction.SetNull);
                    table.ForeignKey(
                        name: "FK_employees_users_id",
                        column: x => x.id,
                        principalTable: "users",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "activities",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    title = table.Column<string>(type: "character varying(300)", maxLength: 300, nullable: false),
                    description = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    employee_id = table.Column<long>(type: "bigint", nullable: false),
                    project_id = table.Column<long>(type: "bigint", nullable: true),
                    activity_type = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    scheduled_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    due_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    completed_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    estimated_hours = table.Column<double>(type: "double precision", nullable: false),
                    actual_hours = table.Column<double>(type: "double precision", nullable: false),
                    status = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    priority = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    comments = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_activities", x => x.id);
                    table.ForeignKey(
                        name: "FK_activities_employees_employee_id",
                        column: x => x.employee_id,
                        principalTable: "employees",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_activities_projects_project_id",
                        column: x => x.project_id,
                        principalTable: "projects",
                        principalColumn: "id",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "compensationRequests",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    EmployeeId = table.Column<long>(type: "bigint", nullable: false),
                    WorkDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    RequestedCompensationDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    Status = table.Column<string>(type: "text", nullable: false),
                    Justification = table.Column<string>(type: "text", nullable: true),
                    ApprovedById = table.Column<long>(type: "bigint", nullable: true),
                    RequestedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    DecidedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_compensationRequests", x => x.Id);
                    table.ForeignKey(
                        name: "FK_compensationRequests_employees_EmployeeId",
                        column: x => x.EmployeeId,
                        principalTable: "employees",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_compensationRequests_users_ApprovedById",
                        column: x => x.ApprovedById,
                        principalTable: "users",
                        principalColumn: "id",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "extra_hours",
                columns: table => new
                {
                    registry = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    id = table.Column<long>(type: "bigint", nullable: false),
                    date = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    startTime = table.Column<TimeSpan>(type: "interval", nullable: false),
                    endTime = table.Column<TimeSpan>(type: "interval", nullable: false),
                    diurnal = table.Column<double>(type: "double precision", nullable: false),
                    nocturnal = table.Column<double>(type: "double precision", nullable: false),
                    diurnalHoliday = table.Column<double>(type: "double precision", nullable: false),
                    nocturnalHoliday = table.Column<double>(type: "double precision", nullable: false),
                    extraHours = table.Column<double>(type: "double precision", nullable: false),
                    diurnalAmount = table.Column<double>(type: "double precision", nullable: false),
                    nocturnalAmount = table.Column<double>(type: "double precision", nullable: false),
                    diurnalHolidayAmount = table.Column<double>(type: "double precision", nullable: false),
                    nocturnalHolidayAmount = table.Column<double>(type: "double precision", nullable: false),
                    totalAmount = table.Column<double>(type: "double precision", nullable: false),
                    observations = table.Column<string>(type: "text", nullable: true),
                    approved = table.Column<bool>(type: "boolean", nullable: false),
                    approved_by_manager_id = table.Column<long>(type: "bigint", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_extra_hours", x => x.registry);
                    table.ForeignKey(
                        name: "FK_extra_hours_employees_id",
                        column: x => x.id,
                        principalTable: "employees",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_extra_hours_managers_approved_by_manager_id",
                        column: x => x.approved_by_manager_id,
                        principalTable: "managers",
                        principalColumn: "manager_id");
                });

            migrationBuilder.CreateTable(
                name: "project_assignments",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    project_id = table.Column<long>(type: "bigint", nullable: false),
                    employee_id = table.Column<long>(type: "bigint", nullable: false),
                    role = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    assigned_hours = table.Column<double>(type: "double precision", nullable: true),
                    start_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    end_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    is_active = table.Column<bool>(type: "boolean", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_project_assignments", x => x.id);
                    table.ForeignKey(
                        name: "FK_project_assignments_employees_employee_id",
                        column: x => x.employee_id,
                        principalTable: "employees",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_project_assignments_projects_project_id",
                        column: x => x.project_id,
                        principalTable: "projects",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "ArticlePoints",
                columns: new[] { "Id", "Content", "Title" },
                values: new object[,]
                {
                    { 1, "Business casual.", "Dress Code" },
                    { 2, "Allowed 2 days a week.", "Remote Work" }
                });

            migrationBuilder.InsertData(
                table: "articles",
                columns: new[] { "Id", "Introduction", "Title" },
                values: new object[,]
                {
                    { 1, "Overview of company rules.", "Company Policies" },
                    { 2, "List of holidays for 2025.", "Holiday Schedule" }
                });

            migrationBuilder.InsertData(
                table: "extra_hours_config",
                columns: new[] { "id", "diurnalEnd", "diurnalHolidayMultiplier", "diurnalMultiplier", "diurnalStart", "nocturnalHolidayMultiplier", "nocturnalMultiplier", "weeklyExtraHoursLimit" },
                values: new object[] { 1L, new TimeSpan(0, 21, 0, 0, 0), 2.0, 1.25, new TimeSpan(0, 6, 0, 0, 0), 2.5, 1.75, 12.0 });

            migrationBuilder.InsertData(
                table: "projects",
                columns: new[] { "id", "budget_hours", "client_name", "created_at", "description", "end_date", "name", "start_date", "status", "updated_at" },
                values: new object[,]
                {
                    { 1L, null, "Synaptica Corp", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Migrating to .NET 9 and modernizing frontend", null, "Synaptica.NET Upgrade", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "InProgress", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 2L, null, "Internal", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "New system for managing employee hours", null, "HR Management System", new DateTime(2025, 2, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Planning", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.InsertData(
                table: "users",
                columns: new[] { "id", "email", "name", "password", "role", "username" },
                values: new object[,]
                {
                    { 1L, "carlos_perez@example.com", "Carlos Miguel Pérez Sánchez", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "manager", "carlos_perez" },
                    { 2L, "laura_gomez@example.com", "Laura Patricia Gómez Torres", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "superusuario", "laura_gomez" },
                    { 3L, "maria_sanchez@example.com", "María Fernanda Sánchez Morales", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "manager", "maria_sanchez" },
                    { 4L, "luis_fernandez@example.com", "Luis Javier Fernández Gutiérrez", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "manager", "luis_fernandez" },
                    { 5L, "paula_ramirez@example.com", "Paula Andrea Ramírez Quintana", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "manager", "paula_ramirez" },
                    { 12349L, "jose.miguel.ospina.@example.com", "Jose Miguel Ospina ", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "jose.miguel.ospina." },
                    { 123456L, "ana_garcia@example.com", "Ana María García López", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "ana_garcia" },
                    { 123462L, "miguel_torres@example.com", "Miguel Ángel Torres Jiménez", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "miguel_torres" },
                    { 123473L, "diego_lopez@example.com", "Diego López Ramírez", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "diego_lopez" },
                    { 123495L, "antonio_salcedo@example.com", "Antonio Salcedo López", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "antonio_salcedo" },
                    { 123525L, "anapaula_montoya@example.com", "Ana Paula Montoya Estrada", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "anapaula_montoya" },
                    { 123529L, "julio_calderon@example.com", "Julio Calderón Pineda", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "julio_calderon" },
                    { 123541L, "isabel_pineda@example.com", "Isabel Pineda Salcedo", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "isabel_pineda" },
                    { 123643L, "lina_morales@example.com", "Lina Morales Díaz", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "lina_morales" },
                    { 654321L, "juan.peréz@example.com", "Juan Peréz", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "juan.peréz" }
                });

            migrationBuilder.InsertData(
                table: "managers",
                columns: new[] { "manager_id", "manager_name" },
                values: new object[,]
                {
                    { 1L, "Carlos Miguel Pérez Sánchez" },
                    { 2L, "Laura Patricia Gómez Torres" },
                    { 3L, "María Fernanda Sánchez Morales" },
                    { 4L, "Luis Javier Fernández Gutiérrez" },
                    { 5L, "Paula Andrea Ramírez Quintana" }
                });

            migrationBuilder.InsertData(
                table: "employees",
                columns: new[] { "id", "manager_id", "name", "position", "salary" },
                values: new object[,]
                {
                    { 12349L, 2L, "Jose Miguel Ospina ", "Analista nivel 3", 6500000.0 },
                    { 123456L, 1L, "Ana María García López", "Analista nivel 2", 4500000.0 },
                    { 123462L, 5L, "Miguel Ángel Torres Jiménez", "Gerente de proyectos", 7891234.0 },
                    { 123473L, 1L, "Diego López Ramírez", "CallCenter nivel 1", 5220620.0 },
                    { 123495L, 2L, "Antonio Salcedo López", "Técnico de operaciones", 7929343.0 },
                    { 123525L, 2L, "Ana Paula Montoya Estrada", "Analista nivel 1", 6800936.0 },
                    { 123529L, 4L, "Julio Calderón Pineda", "Consultor financiero", 4030289.0 },
                    { 123541L, 2L, "Isabel Pineda Salcedo", "Técnico de operaciones", 5472593.0 },
                    { 123643L, 4L, "Lina Morales Díaz", "Gerente de proyectos", 3429870.0 },
                    { 654321L, 2L, "Juan Peréz", "Analista nivel 3", 4500000.0 }
                });

            migrationBuilder.InsertData(
                table: "extra_hours",
                columns: new[] { "registry", "approved_by_manager_id", "approved", "date", "diurnal", "diurnalAmount", "diurnalHoliday", "diurnalHolidayAmount", "endTime", "extraHours", "id", "nocturnal", "nocturnalAmount", "nocturnalHoliday", "nocturnalHolidayAmount", "observations", "startTime", "totalAmount" },
                values: new object[,]
                {
                    { 106, 1L, true, new DateTime(2025, 4, 5, 0, 0, 0, 0, DateTimeKind.Utc), 2.0, 0.0, 0.0, 0.0, new TimeSpan(0, 19, 30, 0, 0), 2.0, 123456L, 0.0, 0.0, 0.0, 0.0, "Desarrollo módulo reportes", new TimeSpan(0, 17, 30, 0, 0), 0.0 },
                    { 112, null, false, new DateTime(2025, 4, 11, 0, 0, 0, 0, DateTimeKind.Utc), 1.0, 0.0, 0.0, 0.0, new TimeSpan(0, 22, 0, 0, 0), 2.0, 123456L, 1.0, 0.0, 0.0, 0.0, "Corrección de errores", new TimeSpan(0, 20, 0, 0, 0), 0.0 },
                    { 114, null, false, new DateTime(2025, 4, 6, 0, 0, 0, 0, DateTimeKind.Utc), 0.0, 0.0, 3.0, 0.0, new TimeSpan(0, 10, 4, 0, 0), 3.0, 123462L, 0.0, 0.0, 0.0, 0.0, "Planificación trimestral", new TimeSpan(0, 7, 4, 0, 0), 0.0 },
                    { 117, 1L, true, new DateTime(2025, 4, 5, 0, 0, 0, 0, DateTimeKind.Utc), 1.8799999999999999, 0.0, 0.0, 0.0, new TimeSpan(0, 21, 7, 0, 0), 2.0, 123473L, 0.12, 0.0, 0.0, 0.0, "Atención extendida clientes", new TimeSpan(0, 19, 7, 0, 0), 0.0 },
                    { 128, 2L, true, new DateTime(2025, 4, 6, 0, 0, 0, 0, DateTimeKind.Utc), 0.0, 0.0, 3.0, 0.0, new TimeSpan(0, 12, 0, 0, 0), 3.0, 123643L, 0.0, 0.0, 0.0, 0.0, "Reunión clientes", new TimeSpan(0, 9, 0, 0, 0), 0.0 },
                    { 135, 1L, true, new DateTime(2025, 4, 4, 0, 0, 0, 0, DateTimeKind.Utc), 1.3, 0.0, 0.0, 0.0, new TimeSpan(0, 14, 24, 0, 0), 1.3, 123456L, 0.0, 0.0, 0.0, 0.0, "Mantenimiento sistema horas extra", new TimeSpan(0, 13, 6, 0, 0), 0.0 }
                });

            migrationBuilder.CreateIndex(
                name: "IX_activities_employee_id",
                table: "activities",
                column: "employee_id");

            migrationBuilder.CreateIndex(
                name: "IX_activities_project_id",
                table: "activities",
                column: "project_id");

            migrationBuilder.CreateIndex(
                name: "IX_activities_scheduled_date",
                table: "activities",
                column: "scheduled_date");

            migrationBuilder.CreateIndex(
                name: "IX_compensationRequests_ApprovedById",
                table: "compensationRequests",
                column: "ApprovedById");

            migrationBuilder.CreateIndex(
                name: "IX_compensationRequests_EmployeeId",
                table: "compensationRequests",
                column: "EmployeeId");

            migrationBuilder.CreateIndex(
                name: "IX_employees_manager_id",
                table: "employees",
                column: "manager_id");

            migrationBuilder.CreateIndex(
                name: "IX_extra_hours_approved_by_manager_id",
                table: "extra_hours",
                column: "approved_by_manager_id");

            migrationBuilder.CreateIndex(
                name: "IX_extra_hours_id",
                table: "extra_hours",
                column: "id");

            migrationBuilder.CreateIndex(
                name: "IX_project_assignments_employee_id",
                table: "project_assignments",
                column: "employee_id");

            migrationBuilder.CreateIndex(
                name: "IX_project_assignments_project_id",
                table: "project_assignments",
                column: "project_id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "activities");

            migrationBuilder.DropTable(
                name: "ArticlePoints");

            migrationBuilder.DropTable(
                name: "articles");

            migrationBuilder.DropTable(
                name: "compensationRequests");

            migrationBuilder.DropTable(
                name: "extra_hours");

            migrationBuilder.DropTable(
                name: "extra_hours_config");

            migrationBuilder.DropTable(
                name: "project_assignments");

            migrationBuilder.DropTable(
                name: "employees");

            migrationBuilder.DropTable(
                name: "projects");

            migrationBuilder.DropTable(
                name: "managers");

            migrationBuilder.DropTable(
                name: "users");
        }
    }
}
