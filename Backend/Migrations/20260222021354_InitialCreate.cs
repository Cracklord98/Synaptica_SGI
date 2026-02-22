using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Synaptica.API.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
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
                    ProjectValue = table.Column<double>(type: "double precision", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_marketing_cases", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "marketing_channels",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Color = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    LeadsGenerated = table.Column<int>(type: "integer", nullable: false),
                    ConversionRate = table.Column<double>(type: "double precision", nullable: false),
                    Investment = table.Column<double>(type: "double precision", nullable: false),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_marketing_channels", x => x.id);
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
                name: "users",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    email = table.Column<string>(type: "text", nullable: false),
                    name = table.Column<string>(type: "text", nullable: false),
                    password = table.Column<string>(type: "text", nullable: false),
                    role = table.Column<string>(type: "text", nullable: false),
                    username = table.Column<string>(type: "text", nullable: false),
                    photo_url = table.Column<string>(type: "text", nullable: true),
                    bio = table.Column<string>(type: "text", nullable: true),
                    phrase = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_users", x => x.id);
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
                name: "marketing_campaigns",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Name = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Description = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    channel_id = table.Column<long>(type: "bigint", nullable: true),
                    Status = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    start_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    end_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    budget = table.Column<double>(type: "double precision", nullable: false),
                    actual_spend = table.Column<double>(type: "double precision", nullable: false),
                    target_leads = table.Column<int>(type: "integer", nullable: false),
                    actual_leads = table.Column<int>(type: "integer", nullable: false),
                    conversion_rate = table.Column<double>(type: "double precision", nullable: false),
                    Notes = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_marketing_campaigns", x => x.id);
                    table.ForeignKey(
                        name: "FK_marketing_campaigns_marketing_channels_channel_id",
                        column: x => x.channel_id,
                        principalTable: "marketing_channels",
                        principalColumn: "id",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "marketing_investments",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    ChannelId = table.Column<long>(type: "bigint", nullable: false),
                    Year = table.Column<int>(type: "integer", nullable: false),
                    Month = table.Column<int>(type: "integer", nullable: false),
                    Amount = table.Column<double>(type: "double precision", nullable: false),
                    Notes = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_marketing_investments", x => x.id);
                    table.ForeignKey(
                        name: "FK_marketing_investments_marketing_channels_ChannelId",
                        column: x => x.ChannelId,
                        principalTable: "marketing_channels",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "estimations",
                columns: table => new
                {
                    id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    project_name = table.Column<string>(type: "text", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    total_ideal_hours = table.Column<double>(type: "double precision", nullable: false),
                    total_adjusted_hours = table.Column<double>(type: "double precision", nullable: false),
                    buffer_percentage = table.Column<double>(type: "double precision", nullable: false),
                    risk_level = table.Column<string>(type: "text", nullable: false),
                    confidence_level = table.Column<double>(type: "double precision", nullable: false),
                    raw_data_json = table.Column<string>(type: "text", nullable: false),
                    project_id = table.Column<long>(type: "bigint", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_estimations", x => x.id);
                    table.ForeignKey(
                        name: "FK_estimations_projects_project_id",
                        column: x => x.project_id,
                        principalTable: "projects",
                        principalColumn: "id",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "audit_logs",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    user_id = table.Column<long>(type: "bigint", nullable: false),
                    Action = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    EntityType = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    entity_id = table.Column<long>(type: "bigint", nullable: false),
                    EntityName = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                    old_values = table.Column<string>(type: "text", nullable: true),
                    new_values = table.Column<string>(type: "text", nullable: true),
                    IpAddress = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_audit_logs", x => x.id);
                    table.ForeignKey(
                        name: "FK_audit_logs_users_user_id",
                        column: x => x.user_id,
                        principalTable: "users",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "documents",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    FileName = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    ContentType = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    FilePath = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    file_size = table.Column<long>(type: "bigint", nullable: true),
                    Category = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    related_entity_type = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    related_entity_id = table.Column<long>(type: "bigint", nullable: true),
                    uploaded_by = table.Column<long>(type: "bigint", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_documents", x => x.id);
                    table.ForeignKey(
                        name: "FK_documents_users_uploaded_by",
                        column: x => x.uploaded_by,
                        principalTable: "users",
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
                name: "notifications",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    user_id = table.Column<long>(type: "bigint", nullable: false),
                    Title = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Message = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    Type = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    Category = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    is_read = table.Column<bool>(type: "boolean", nullable: false),
                    ActionUrl = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    related_entity_type = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    related_entity_id = table.Column<long>(type: "bigint", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    read_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_notifications", x => x.id);
                    table.ForeignKey(
                        name: "FK_notifications_users_user_id",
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
                name: "employees",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false),
                    name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    position = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    department = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    salary = table.Column<double>(type: "double precision", nullable: true),
                    joining_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    performance = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: true),
                    potential = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: true),
                    bank_name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    account_number = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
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
                name: "CompensationRequests",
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
                    table.PrimaryKey("PK_CompensationRequests", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CompensationRequests_employees_EmployeeId",
                        column: x => x.EmployeeId,
                        principalTable: "employees",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_CompensationRequests_users_ApprovedById",
                        column: x => x.ApprovedById,
                        principalTable: "users",
                        principalColumn: "id",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "disabilities",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    employee_id = table.Column<long>(type: "bigint", nullable: false),
                    type = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    start_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    end_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    days = table.Column<int>(type: "integer", nullable: false),
                    status = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    entity = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    diagnosis = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: false),
                    certificate_path = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_disabilities", x => x.id);
                    table.ForeignKey(
                        name: "FK_disabilities_employees_employee_id",
                        column: x => x.employee_id,
                        principalTable: "employees",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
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
                    approved_by_manager_id = table.Column<long>(type: "bigint", nullable: true),
                    project_id = table.Column<long>(type: "bigint", nullable: true)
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
                    table.ForeignKey(
                        name: "FK_extra_hours_projects_project_id",
                        column: x => x.project_id,
                        principalTable: "projects",
                        principalColumn: "id");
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

            migrationBuilder.CreateTable(
                name: "vacation_requests",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    employee_id = table.Column<long>(type: "bigint", nullable: false),
                    start_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    end_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    days = table.Column<int>(type: "integer", nullable: false),
                    type = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    status = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    notes = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    approved_by = table.Column<long>(type: "bigint", nullable: true),
                    approved_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    rejection_reason = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_vacation_requests", x => x.id);
                    table.ForeignKey(
                        name: "FK_vacation_requests_employees_approved_by",
                        column: x => x.approved_by,
                        principalTable: "employees",
                        principalColumn: "id",
                        onDelete: ReferentialAction.SetNull);
                    table.ForeignKey(
                        name: "FK_vacation_requests_employees_employee_id",
                        column: x => x.employee_id,
                        principalTable: "employees",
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

            migrationBuilder.InsertData(
                table: "extra_hours_config",
                columns: new[] { "id", "diurnalEnd", "diurnalHolidayMultiplier", "diurnalMultiplier", "diurnalStart", "nocturnalHolidayMultiplier", "nocturnalMultiplier", "weeklyExtraHoursLimit" },
                values: new object[] { 1L, new TimeSpan(0, 21, 0, 0, 0), 2.0, 1.25, new TimeSpan(0, 6, 0, 0, 0), 2.5, 1.75, 12.0 });

            migrationBuilder.InsertData(
                table: "marketing_cases",
                columns: new[] { "id", "Challenge", "Client", "CreatedAt", "Industry", "ProjectValue", "Results", "Solution", "Testimonial" },
                values: new object[,]
                {
                    { 1L, "El banco necesitaba modernizar su plataforma de banca digital que tenía más de 8 años de antigüedad, con tiempos de respuesta lentos y una tasa de abandono del 45% en el proceso de apertura de cuentas en línea.", "Banco Nacional de Colombia", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Banca y Finanzas", 450000000.0, "Reducción del 65% en tiempos de carga, aumento del 180% en aperturas de cuentas digitales, y NPS pasó de 32 a 78 puntos en 6 meses.", "Implementamos una solución integral con arquitectura de microservicios en Azure, rediseño UX/UI basado en Design Thinking, y migración progresiva usando el patrón Strangler Fig para minimizar riesgos.", "Synaptica transformó nuestra visión digital. El equipo no solo entregó a tiempo, sino que superó nuestras expectativas en cada sprint. — CTO, Banco Nacional" },
                    { 2L, "El proceso de reclamaciones tomaba en promedio 15 días hábiles con múltiples puntos de contacto manual, generando insatisfacción en los clientes y altos costos operativos.", "Seguros Bolívar", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Seguros", 280000000.0, "Tiempo de resolución reducido a 3 días hábiles, detección de fraude mejorada en 40%, y ahorro operativo de $2.100M anuales.", "Desarrollamos un sistema de gestión de reclamaciones con automatización RPA, integración de ML para detección de fraude, y un portal de autoservicio para los asegurados con seguimiento en tiempo real.", "La automatización que implementó Synaptica nos permitió escalar sin aumentar personal. Es un caso de éxito que presentamos en nuestro board cada trimestre. — VP Operaciones" },
                    { 3L, "La cadena de retail necesitaba unificar los datos de sus 500+ tiendas para tener visibilidad en tiempo real del inventario y predecir la demanda con mayor precisión.", "Grupo Éxito", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Retail", 380000000.0, "Reducción del 35% en quiebres de inventario, mejora del 22% en rotación, y ROI del proyecto alcanzado en solo 8 meses.", "Creamos un Data Lake en AWS con pipelines ETL automatizados, dashboards ejecutivos en Power BI, y modelos predictivos de demanda usando XGBoost entrenados con 3 años de datos históricos.", "Pasamos de tomar decisiones con datos de la semana pasada a tener visibilidad minuto a minuto. Esto cambió completamente nuestra estrategia de abastecimiento. — Director Supply Chain" }
                });

            migrationBuilder.InsertData(
                table: "marketing_channels",
                columns: new[] { "id", "Color", "ConversionRate", "CreatedAt", "Investment", "IsActive", "LeadsGenerated", "Name" },
                values: new object[,]
                {
                    { 1L, "#0077B5", 12.5, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 4500000.0, true, 145, "LinkedIn" },
                    { 2L, "#4285F4", 8.3000000000000007, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 8200000.0, true, 320, "Google Ads" },
                    { 3L, "#1877F2", 6.0999999999999996, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 3800000.0, true, 210, "Facebook" },
                    { 4L, "#10B981", 22.399999999999999, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 1200000.0, true, 89, "Referidos" },
                    { 5L, "#F59E0B", 4.7999999999999998, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 2100000.0, true, 175, "Email Marketing" },
                    { 6L, "#8B5CF6", 18.5, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 5500000.0, true, 65, "Eventos" }
                });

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
                table: "projects",
                columns: new[] { "id", "budget_hours", "client_name", "created_at", "description", "end_date", "name", "start_date", "status", "updated_at" },
                values: new object[,]
                {
                    { 1L, null, "Banco Nacional", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Rediseño completo de la app móvil para clientes personas.", null, "Banca Móvil 2.0", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "InProgress", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 2L, null, "Bancolombia", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Migración de sistema legacy a microservicios en Azure.", null, "Migración Core Bancario", new DateTime(2025, 2, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Planning", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 3L, null, "Bancolombia", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Implementación de modelos ML para detectar transacciones sospechosas en tiempo real.", null, "Sistema de Detección de Fraude", new DateTime(2025, 3, 1, 0, 0, 0, 0, DateTimeKind.Utc), "InProgress", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 4L, null, "Banco Internacional", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Nuevo portal para clientes empresariales con dashboard financiero.", new DateTime(2024, 12, 15, 0, 0, 0, 0, DateTimeKind.Utc), "Portal Corporativo", new DateTime(2024, 6, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Completed", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) }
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
                table: "users",
                columns: new[] { "id", "bio", "photo_url", "phrase", "email", "name", "password", "role", "username" },
                values: new object[,]
                {
                    { 1L, null, null, null, "carlos_perez@example.com", "Carlos Miguel Pérez Sánchez", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "manager", "carlos_perez" },
                    { 2L, null, null, null, "laura_gomez@example.com", "Laura Patricia Gómez Torres", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "superusuario", "laura_gomez" },
                    { 3L, null, null, null, "maria_sanchez@example.com", "María Fernanda Sánchez Morales", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "manager", "maria_sanchez" },
                    { 4L, null, null, null, "luis_fernandez@example.com", "Luis Javier Fernández Gutiérrez", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "manager", "luis_fernandez" },
                    { 5L, null, null, null, "paula_ramirez@example.com", "Paula Andrea Ramírez Quintana", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "manager", "paula_ramirez" },
                    { 12349L, null, null, null, "jose.miguel.ospina.@example.com", "Jose Miguel Ospina ", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "jose.miguel.ospina." },
                    { 123456L, null, null, null, "ana_garcia@example.com", "Ana María García López", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "ana_garcia" },
                    { 123462L, null, null, null, "miguel_torres@example.com", "Miguel Ángel Torres Jiménez", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "miguel_torres" },
                    { 123473L, null, null, null, "diego_lopez@example.com", "Diego López Ramírez", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "diego_lopez" },
                    { 123495L, null, null, null, "antonio_salcedo@example.com", "Antonio Salcedo López", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "antonio_salcedo" },
                    { 123525L, null, null, null, "anapaula_montoya@example.com", "Ana Paula Montoya Estrada", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "anapaula_montoya" },
                    { 123529L, null, null, null, "julio_calderon@example.com", "Julio Calderón Pineda", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "julio_calderon" },
                    { 123541L, null, null, null, "isabel_pineda@example.com", "Isabel Pineda Salcedo", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "isabel_pineda" },
                    { 123643L, null, null, null, "lina_morales@example.com", "Lina Morales Díaz", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "lina_morales" },
                    { 654321L, null, null, null, "juan.peréz@example.com", "Juan Peréz", "$2a$11$D.KWCEdIzmt.vzNO2yYxOOUXRlcFZ7OkKfwU1xqdn5edkUSn0Y1m.", "empleado", "juan.peréz" }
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
                table: "marketing_investments",
                columns: new[] { "id", "Amount", "ChannelId", "CreatedAt", "Month", "Notes", "Year" },
                values: new object[,]
                {
                    { 1L, 3200000.0, 1L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 1, null, 2025 },
                    { 2L, 3800000.0, 1L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 2, null, 2025 },
                    { 3L, 4100000.0, 1L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 3, null, 2025 },
                    { 4L, 4500000.0, 1L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 4, null, 2025 },
                    { 5L, 4800000.0, 1L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 5, null, 2025 },
                    { 6L, 5200000.0, 1L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 6, null, 2025 },
                    { 7L, 6500000.0, 2L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 1, null, 2025 },
                    { 8L, 7000000.0, 2L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 2, null, 2025 },
                    { 9L, 7200000.0, 2L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 3, null, 2025 },
                    { 10L, 7800000.0, 2L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 4, null, 2025 },
                    { 11L, 8000000.0, 2L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 5, null, 2025 },
                    { 12L, 8200000.0, 2L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 6, null, 2025 },
                    { 13L, 2800000.0, 3L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 1, null, 2025 },
                    { 14L, 3000000.0, 3L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 2, null, 2025 },
                    { 15L, 3200000.0, 3L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 3, null, 2025 },
                    { 16L, 3500000.0, 3L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 4, null, 2025 },
                    { 17L, 3600000.0, 3L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 5, null, 2025 },
                    { 18L, 3800000.0, 3L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 6, null, 2025 },
                    { 19L, 800000.0, 4L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 1, null, 2025 },
                    { 20L, 900000.0, 4L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 2, null, 2025 },
                    { 21L, 1000000.0, 4L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 3, null, 2025 },
                    { 22L, 1100000.0, 4L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 4, null, 2025 },
                    { 23L, 1150000.0, 4L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 5, null, 2025 },
                    { 24L, 1200000.0, 4L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 6, null, 2025 },
                    { 25L, 1500000.0, 5L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 1, null, 2025 },
                    { 26L, 1650000.0, 5L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 2, null, 2025 },
                    { 27L, 1800000.0, 5L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 3, null, 2025 },
                    { 28L, 1900000.0, 5L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 4, null, 2025 },
                    { 29L, 2000000.0, 5L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 5, null, 2025 },
                    { 30L, 2100000.0, 5L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 6, null, 2025 },
                    { 31L, 4000000.0, 6L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 1, null, 2025 },
                    { 32L, 3500000.0, 6L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 2, null, 2025 },
                    { 33L, 4200000.0, 6L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 3, null, 2025 },
                    { 34L, 5000000.0, 6L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 4, null, 2025 },
                    { 35L, 5200000.0, 6L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 5, null, 2025 },
                    { 36L, 5500000.0, 6L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 6, null, 2025 }
                });

            migrationBuilder.InsertData(
                table: "employees",
                columns: new[] { "id", "account_number", "bank_name", "department", "joining_date", "manager_id", "name", "performance", "position", "potential", "salary" },
                values: new object[,]
                {
                    { 12349L, null, null, null, null, 2L, "Jose Miguel Ospina ", null, "Líder Técnico", null, 6500000.0 },
                    { 123456L, null, null, null, null, 1L, "Ana María García López", null, "Arquitecta de Software", null, 4500000.0 },
                    { 123462L, null, null, null, null, 5L, "Miguel Ángel Torres Jiménez", null, "Gerente de Tecnología", null, 7891234.0 },
                    { 123473L, null, null, null, null, 1L, "Diego López Ramírez", null, "Desarrollador Full Stack", null, 5220620.0 },
                    { 123495L, null, null, null, null, 2L, "Antonio Salcedo López", null, "DevOps Engineer", null, 7929343.0 },
                    { 123525L, null, null, null, null, 2L, "Ana Paula Montoya Estrada", null, "Analista de Negocio", null, 6800936.0 },
                    { 123529L, null, null, null, null, 4L, "Julio Calderón Pineda", null, "Consultor SAP", null, 4030289.0 },
                    { 123541L, null, null, null, null, 2L, "Isabel Pineda Salcedo", null, "Ingeniera QA", null, 5472593.0 },
                    { 123643L, null, null, null, null, 4L, "Lina Morales Díaz", null, "Project Manager", null, 3429870.0 },
                    { 654321L, null, null, null, null, 2L, "Juan Peréz", null, "Desarrollador Mobile", null, 4500000.0 }
                });

            migrationBuilder.InsertData(
                table: "CompensationRequests",
                columns: new[] { "Id", "ApprovedById", "DecidedAt", "EmployeeId", "Justification", "RequestedAt", "RequestedCompensationDate", "Status", "WorkDate" },
                values: new object[,]
                {
                    { 1, null, null, 123456L, "Compensación por horas extra en despliegue fin de semana", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2025, 1, 6, 0, 0, 0, 0, DateTimeKind.Utc), "Pending", new DateTime(2024, 12, 22, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 2, 1L, new DateTime(2024, 12, 18, 0, 0, 0, 0, DateTimeKind.Utc), 123473L, "Día libre por guardia nocturna", new DateTime(2024, 12, 17, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2024, 12, 27, 0, 0, 0, 0, DateTimeKind.Utc), "Approved", new DateTime(2024, 12, 12, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 3, 2L, new DateTime(2024, 12, 13, 0, 0, 0, 0, DateTimeKind.Utc), 654321L, "Solicitud personal", new DateTime(2024, 12, 12, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2024, 12, 22, 0, 0, 0, 0, DateTimeKind.Utc), "Rejected", new DateTime(2024, 12, 7, 0, 0, 0, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.InsertData(
                table: "activities",
                columns: new[] { "id", "activity_type", "actual_hours", "comments", "completed_date", "created_at", "description", "due_date", "employee_id", "estimated_hours", "priority", "project_id", "scheduled_date", "status", "title", "updated_at" },
                values: new object[,]
                {
                    { 1L, "Development", 0.0, null, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Integrar SDK de huella y rostro en App Android", null, 123473L, 8.0, "High", 1L, new DateTime(2025, 1, 6, 0, 0, 0, 0, DateTimeKind.Utc), "Pending", "Implementar Login Biométrico", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 2L, "Design", 5.0, "Aprobado por cliente", new DateTime(2025, 1, 4, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Crear UI/UX para transferencias inmediatas", null, 654321L, 5.0, "Medium", 1L, new DateTime(2025, 1, 3, 0, 0, 0, 0, DateTimeKind.Utc), "Completed", "Diseñar Pantalla de Transferencias", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 3L, "Architecture", 12.0, null, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Documentar patrones de comunicación entre servicios", null, 123456L, 16.0, "Critical", 2L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "In Progress", "Definir Arquitectura Microservicios", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 4L, "DataScience", 0.0, null, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Ejecutar entrenamiento con dataset de Q4 2024", null, 123525L, 24.0, "High", 3L, new DateTime(2025, 1, 11, 0, 0, 0, 0, DateTimeKind.Utc), "Pending", "Entrenar Modelo Anomalías", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.InsertData(
                table: "extra_hours",
                columns: new[] { "registry", "approved_by_manager_id", "project_id", "approved", "date", "diurnal", "diurnalAmount", "diurnalHoliday", "diurnalHolidayAmount", "endTime", "extraHours", "id", "nocturnal", "nocturnalAmount", "nocturnalHoliday", "nocturnalHolidayAmount", "observations", "startTime", "totalAmount" },
                values: new object[,]
                {
                    { 106, 1L, null, true, new DateTime(2025, 4, 5, 0, 0, 0, 0, DateTimeKind.Utc), 2.0, 0.0, 0.0, 0.0, new TimeSpan(0, 19, 30, 0, 0), 2.0, 123456L, 0.0, 0.0, 0.0, 0.0, "Despliegue de release v2.1", new TimeSpan(0, 17, 30, 0, 0), 0.0 },
                    { 112, null, null, false, new DateTime(2025, 4, 11, 0, 0, 0, 0, DateTimeKind.Utc), 1.0, 0.0, 0.0, 0.0, new TimeSpan(0, 22, 0, 0, 0), 2.0, 123456L, 1.0, 0.0, 0.0, 0.0, "Corrección de errores críticos en prod", new TimeSpan(0, 20, 0, 0, 0), 0.0 },
                    { 114, null, null, false, new DateTime(2025, 4, 6, 0, 0, 0, 0, DateTimeKind.Utc), 0.0, 0.0, 3.0, 0.0, new TimeSpan(0, 10, 4, 0, 0), 3.0, 123462L, 0.0, 0.0, 0.0, 0.0, "Soporte fin de semana Bancolombia", new TimeSpan(0, 7, 4, 0, 0), 0.0 },
                    { 117, 1L, null, true, new DateTime(2025, 4, 5, 0, 0, 0, 0, DateTimeKind.Utc), 1.8799999999999999, 0.0, 0.0, 0.0, new TimeSpan(0, 21, 7, 0, 0), 2.0, 123473L, 0.12, 0.0, 0.0, 0.0, "Atención incidente seguridad", new TimeSpan(0, 19, 7, 0, 0), 0.0 },
                    { 128, 2L, null, true, new DateTime(2025, 4, 6, 0, 0, 0, 0, DateTimeKind.Utc), 0.0, 0.0, 3.0, 0.0, new TimeSpan(0, 12, 0, 0, 0), 3.0, 123643L, 0.0, 0.0, 0.0, 0.0, "Reunión comité directivo", new TimeSpan(0, 9, 0, 0, 0), 0.0 },
                    { 135, 1L, null, true, new DateTime(2025, 4, 4, 0, 0, 0, 0, DateTimeKind.Utc), 1.3, 0.0, 0.0, 0.0, new TimeSpan(0, 14, 24, 0, 0), 1.3, 123456L, 0.0, 0.0, 0.0, 0.0, "Mantenimiento servidor DB", new TimeSpan(0, 13, 6, 0, 0), 0.0 }
                });

            migrationBuilder.InsertData(
                table: "project_assignments",
                columns: new[] { "id", "assigned_hours", "created_at", "employee_id", "end_date", "is_active", "project_id", "role", "start_date" },
                values: new object[,]
                {
                    { 1L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 123473L, null, true, 1L, "Frontend Dev", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 2L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 654321L, null, true, 1L, "Mobile Dev", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 3L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 123456L, null, true, 2L, "Arquitecto", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 4L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 12349L, null, true, 2L, "Tech Lead", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 5L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 123462L, null, true, 3L, "Project Manager", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 6L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 123525L, null, true, 3L, "Data Scientist", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) }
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
                name: "IX_audit_logs_created_at",
                table: "audit_logs",
                column: "created_at");

            migrationBuilder.CreateIndex(
                name: "IX_audit_logs_EntityType",
                table: "audit_logs",
                column: "EntityType");

            migrationBuilder.CreateIndex(
                name: "IX_audit_logs_user_id",
                table: "audit_logs",
                column: "user_id");

            migrationBuilder.CreateIndex(
                name: "IX_candidates_vacancy_id",
                table: "candidates",
                column: "vacancy_id");

            migrationBuilder.CreateIndex(
                name: "IX_CompensationRequests_ApprovedById",
                table: "CompensationRequests",
                column: "ApprovedById");

            migrationBuilder.CreateIndex(
                name: "IX_CompensationRequests_EmployeeId",
                table: "CompensationRequests",
                column: "EmployeeId");

            migrationBuilder.CreateIndex(
                name: "IX_disabilities_employee_id",
                table: "disabilities",
                column: "employee_id");

            migrationBuilder.CreateIndex(
                name: "IX_disabilities_start_date",
                table: "disabilities",
                column: "start_date");

            migrationBuilder.CreateIndex(
                name: "IX_disabilities_status",
                table: "disabilities",
                column: "status");

            migrationBuilder.CreateIndex(
                name: "IX_documents_uploaded_by",
                table: "documents",
                column: "uploaded_by");

            migrationBuilder.CreateIndex(
                name: "IX_employees_manager_id",
                table: "employees",
                column: "manager_id");

            migrationBuilder.CreateIndex(
                name: "IX_estimations_project_id",
                table: "estimations",
                column: "project_id");

            migrationBuilder.CreateIndex(
                name: "IX_extra_hours_approved_by_manager_id",
                table: "extra_hours",
                column: "approved_by_manager_id");

            migrationBuilder.CreateIndex(
                name: "IX_extra_hours_id",
                table: "extra_hours",
                column: "id");

            migrationBuilder.CreateIndex(
                name: "IX_extra_hours_project_id",
                table: "extra_hours",
                column: "project_id");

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
                name: "IX_marketing_campaigns_channel_id",
                table: "marketing_campaigns",
                column: "channel_id");

            migrationBuilder.CreateIndex(
                name: "IX_marketing_investments_ChannelId",
                table: "marketing_investments",
                column: "ChannelId");

            migrationBuilder.CreateIndex(
                name: "IX_notifications_is_read",
                table: "notifications",
                column: "is_read");

            migrationBuilder.CreateIndex(
                name: "IX_notifications_user_id",
                table: "notifications",
                column: "user_id");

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

            migrationBuilder.CreateIndex(
                name: "IX_project_assignments_employee_id",
                table: "project_assignments",
                column: "employee_id");

            migrationBuilder.CreateIndex(
                name: "IX_project_assignments_project_id",
                table: "project_assignments",
                column: "project_id");

            migrationBuilder.CreateIndex(
                name: "IX_vacation_requests_approved_by",
                table: "vacation_requests",
                column: "approved_by");

            migrationBuilder.CreateIndex(
                name: "IX_vacation_requests_employee_id",
                table: "vacation_requests",
                column: "employee_id");

            migrationBuilder.CreateIndex(
                name: "IX_vacation_requests_start_date",
                table: "vacation_requests",
                column: "start_date");

            migrationBuilder.CreateIndex(
                name: "IX_vacation_requests_status",
                table: "vacation_requests",
                column: "status");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "activities");

            migrationBuilder.DropTable(
                name: "audit_logs");

            migrationBuilder.DropTable(
                name: "CompensationRequests");

            migrationBuilder.DropTable(
                name: "disabilities");

            migrationBuilder.DropTable(
                name: "documents");

            migrationBuilder.DropTable(
                name: "estimations");

            migrationBuilder.DropTable(
                name: "extra_hours");

            migrationBuilder.DropTable(
                name: "extra_hours_config");

            migrationBuilder.DropTable(
                name: "interaction_logs");

            migrationBuilder.DropTable(
                name: "interview_feedbacks");

            migrationBuilder.DropTable(
                name: "marketing_campaigns");

            migrationBuilder.DropTable(
                name: "marketing_cases");

            migrationBuilder.DropTable(
                name: "marketing_investments");

            migrationBuilder.DropTable(
                name: "notifications");

            migrationBuilder.DropTable(
                name: "payroll_details");

            migrationBuilder.DropTable(
                name: "project_assignments");

            migrationBuilder.DropTable(
                name: "vacation_requests");

            migrationBuilder.DropTable(
                name: "prospects");

            migrationBuilder.DropTable(
                name: "job_applications");

            migrationBuilder.DropTable(
                name: "marketing_channels");

            migrationBuilder.DropTable(
                name: "payroll_concepts");

            migrationBuilder.DropTable(
                name: "payroll_entries");

            migrationBuilder.DropTable(
                name: "projects");

            migrationBuilder.DropTable(
                name: "candidates");

            migrationBuilder.DropTable(
                name: "employees");

            migrationBuilder.DropTable(
                name: "payroll_periods");

            migrationBuilder.DropTable(
                name: "vacancies");

            migrationBuilder.DropTable(
                name: "managers");

            migrationBuilder.DropTable(
                name: "users");
        }
    }
}
