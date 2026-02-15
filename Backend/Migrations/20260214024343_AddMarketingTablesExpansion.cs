using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ExtraHours.API.Migrations
{
    /// <inheritdoc />
    public partial class AddMarketingTablesExpansion : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "CreatedAt",
                table: "marketing_cases",
                type: "timestamp with time zone",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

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

            migrationBuilder.CreateIndex(
                name: "IX_marketing_investments_ChannelId",
                table: "marketing_investments",
                column: "ChannelId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "marketing_investments");

            migrationBuilder.DropTable(
                name: "marketing_channels");

            migrationBuilder.DeleteData(
                table: "marketing_cases",
                keyColumn: "id",
                keyValue: 1L);

            migrationBuilder.DeleteData(
                table: "marketing_cases",
                keyColumn: "id",
                keyValue: 2L);

            migrationBuilder.DeleteData(
                table: "marketing_cases",
                keyColumn: "id",
                keyValue: 3L);

            migrationBuilder.DropColumn(
                name: "CreatedAt",
                table: "marketing_cases");
        }
    }
}
