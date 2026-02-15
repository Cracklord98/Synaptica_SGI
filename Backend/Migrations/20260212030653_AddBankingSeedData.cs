using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ExtraHours.API.Migrations
{
    /// <inheritdoc />
    public partial class AddBankingSeedData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "ArticlePoints",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Content", "Title" },
                values: new object[] { "Los datos se clasifican en Públicos, Internos, Confidenciales y Restringidos. Ver anexo A.", "Clasificación de Datos" });

            migrationBuilder.UpdateData(
                table: "ArticlePoints",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Content", "Title" },
                values: new object[] { "El acceso a servidores de producción debe ser siempre a través de la VPN corporativa con 2FA.", "Uso de VPN" });

            migrationBuilder.InsertData(
                table: "ArticlePoints",
                columns: new[] { "Id", "Content", "Title" },
                values: new object[,]
                {
                    { 3, "Se permite flexibilidad de entrada entre 7:00 AM y 9:30 AM.", "Horario Flexible" },
                    { 4, "Se otorgará un auxilio mensual para costos de internet a quienes trabajen >60% remoto.", "Auxilio de Conectividad" },
                    { 5, "Los despliegues solo pueden realizarse Martes y Jueves de 10:00 PM a 2:00 AM.", "Ventanas de Mantenimiento" }
                });

            migrationBuilder.InsertData(
                table: "activities",
                columns: new[] { "id", "activity_type", "actual_hours", "comments", "completed_date", "created_at", "description", "due_date", "employee_id", "estimated_hours", "priority", "project_id", "scheduled_date", "status", "title", "updated_at" },
                values: new object[,]
                {
                    { 1L, "Development", 0.0, null, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Integrar SDK de huella y rostro en App Android", null, 123473L, 8.0, "High", 1L, new DateTime(2025, 1, 6, 0, 0, 0, 0, DateTimeKind.Utc), "Pending", "Implementar Login Biométrico", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 2L, "Design", 5.0, "Aprobado por cliente", new DateTime(2025, 1, 4, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Crear UI/UX para transferencias inmediatas", null, 654321L, 5.0, "Medium", 1L, new DateTime(2025, 1, 3, 0, 0, 0, 0, DateTimeKind.Utc), "Completed", "Diseñar Pantalla de Transferencias", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 3L, "Architecture", 12.0, null, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Documentar patrones de comunicación entre servicios", null, 123456L, 16.0, "Critical", 2L, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "In Progress", "Definir Arquitectura Microservicios", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.UpdateData(
                table: "articles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Introduction", "Title" },
                values: new object[] { "Normas obligatorias para el manejo de datos sensibles bancarios.", "Políticas de Seguridad de la Información" });

            migrationBuilder.UpdateData(
                table: "articles",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Introduction", "Title" },
                values: new object[] { "Lineamientos para el trabajo híbrido y acceso a VPN.", "Guía de Trabajo Remoto" });

            migrationBuilder.InsertData(
                table: "articles",
                columns: new[] { "Id", "Introduction", "Title" },
                values: new object[,]
                {
                    { 3, "Lista actualizada de convenios y beneficios para empleados.", "Beneficios Corporativos 2025" },
                    { 4, "Pasos requeridos para realizar pases a producción en ambientes controlados.", "Protocolo de Despliegue a Producción" }
                });

            migrationBuilder.InsertData(
                table: "compensationRequests",
                columns: new[] { "Id", "ApprovedById", "DecidedAt", "EmployeeId", "Justification", "RequestedAt", "RequestedCompensationDate", "Status", "WorkDate" },
                values: new object[,]
                {
                    { 1, null, null, 123456L, "Compensación por horas extra en despliegue fin de semana", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2025, 1, 6, 0, 0, 0, 0, DateTimeKind.Utc), "Pending", new DateTime(2024, 12, 22, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 2, 1L, new DateTime(2024, 12, 18, 0, 0, 0, 0, DateTimeKind.Utc), 123473L, "Día libre por guardia nocturna", new DateTime(2024, 12, 17, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2024, 12, 27, 0, 0, 0, 0, DateTimeKind.Utc), "Approved", new DateTime(2024, 12, 12, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 3, 2L, new DateTime(2024, 12, 13, 0, 0, 0, 0, DateTimeKind.Utc), 654321L, "Solicitud personal", new DateTime(2024, 12, 12, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2024, 12, 22, 0, 0, 0, 0, DateTimeKind.Utc), "Rejected", new DateTime(2024, 12, 7, 0, 0, 0, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 12349L,
                column: "position",
                value: "Líder Técnico");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123456L,
                column: "position",
                value: "Arquitecta de Software");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123462L,
                column: "position",
                value: "Gerente de Tecnología");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123473L,
                column: "position",
                value: "Desarrollador Full Stack");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123495L,
                column: "position",
                value: "DevOps Engineer");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123525L,
                column: "position",
                value: "Analista de Negocio");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123529L,
                column: "position",
                value: "Consultor SAP");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123541L,
                column: "position",
                value: "Ingeniera QA");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123643L,
                column: "position",
                value: "Project Manager");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 654321L,
                column: "position",
                value: "Desarrollador Mobile");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 106,
                column: "observations",
                value: "Despliegue de release v2.1");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 112,
                column: "observations",
                value: "Corrección de errores críticos en prod");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 114,
                column: "observations",
                value: "Soporte fin de semana Bancolombia");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 117,
                column: "observations",
                value: "Atención incidente seguridad");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 128,
                column: "observations",
                value: "Reunión comité directivo");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 135,
                column: "observations",
                value: "Mantenimiento servidor DB");

            migrationBuilder.InsertData(
                table: "project_assignments",
                columns: new[] { "id", "assigned_hours", "created_at", "employee_id", "end_date", "is_active", "project_id", "role", "start_date" },
                values: new object[,]
                {
                    { 1L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 123473L, null, true, 1L, "Frontend Dev", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 2L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 654321L, null, true, 1L, "Mobile Dev", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 3L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 123456L, null, true, 2L, "Arquitecto", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 4L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 12349L, null, true, 2L, "Tech Lead", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.UpdateData(
                table: "projects",
                keyColumn: "id",
                keyValue: 1L,
                columns: new[] { "client_name", "description", "name" },
                values: new object[] { "Banco Nacional", "Rediseño completo de la app móvil para clientes personas.", "Banca Móvil 2.0" });

            migrationBuilder.UpdateData(
                table: "projects",
                keyColumn: "id",
                keyValue: 2L,
                columns: new[] { "client_name", "description", "name" },
                values: new object[] { "Bancolombia", "Migración de sistema legacy a microservicios en Azure.", "Migración Core Bancario" });

            migrationBuilder.InsertData(
                table: "projects",
                columns: new[] { "id", "budget_hours", "client_name", "created_at", "description", "end_date", "name", "start_date", "status", "updated_at" },
                values: new object[,]
                {
                    { 3L, null, "Bancolombia", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Implementación de modelos ML para detectar transacciones sospechosas en tiempo real.", null, "Sistema de Detección de Fraude", new DateTime(2025, 3, 1, 0, 0, 0, 0, DateTimeKind.Utc), "InProgress", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 4L, null, "Banco Internacional", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Nuevo portal para clientes empresariales con dashboard financiero.", new DateTime(2024, 12, 15, 0, 0, 0, 0, DateTimeKind.Utc), "Portal Corporativo", new DateTime(2024, 6, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Completed", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.InsertData(
                table: "activities",
                columns: new[] { "id", "activity_type", "actual_hours", "comments", "completed_date", "created_at", "description", "due_date", "employee_id", "estimated_hours", "priority", "project_id", "scheduled_date", "status", "title", "updated_at" },
                values: new object[] { 4L, "DataScience", 0.0, null, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Ejecutar entrenamiento con dataset de Q4 2024", null, 123525L, 24.0, "High", 3L, new DateTime(2025, 1, 11, 0, 0, 0, 0, DateTimeKind.Utc), "Pending", "Entrenar Modelo Anomalías", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) });

            migrationBuilder.InsertData(
                table: "project_assignments",
                columns: new[] { "id", "assigned_hours", "created_at", "employee_id", "end_date", "is_active", "project_id", "role", "start_date" },
                values: new object[,]
                {
                    { 5L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 123462L, null, true, 3L, "Project Manager", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 6L, null, new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 123525L, null, true, 3L, "Data Scientist", new DateTime(2025, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc) }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "ArticlePoints",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "ArticlePoints",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "ArticlePoints",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "activities",
                keyColumn: "id",
                keyValue: 1L);

            migrationBuilder.DeleteData(
                table: "activities",
                keyColumn: "id",
                keyValue: 2L);

            migrationBuilder.DeleteData(
                table: "activities",
                keyColumn: "id",
                keyValue: 3L);

            migrationBuilder.DeleteData(
                table: "activities",
                keyColumn: "id",
                keyValue: 4L);

            migrationBuilder.DeleteData(
                table: "articles",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "articles",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "compensationRequests",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "compensationRequests",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "compensationRequests",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "project_assignments",
                keyColumn: "id",
                keyValue: 1L);

            migrationBuilder.DeleteData(
                table: "project_assignments",
                keyColumn: "id",
                keyValue: 2L);

            migrationBuilder.DeleteData(
                table: "project_assignments",
                keyColumn: "id",
                keyValue: 3L);

            migrationBuilder.DeleteData(
                table: "project_assignments",
                keyColumn: "id",
                keyValue: 4L);

            migrationBuilder.DeleteData(
                table: "project_assignments",
                keyColumn: "id",
                keyValue: 5L);

            migrationBuilder.DeleteData(
                table: "project_assignments",
                keyColumn: "id",
                keyValue: 6L);

            migrationBuilder.DeleteData(
                table: "projects",
                keyColumn: "id",
                keyValue: 4L);

            migrationBuilder.DeleteData(
                table: "projects",
                keyColumn: "id",
                keyValue: 3L);

            migrationBuilder.UpdateData(
                table: "ArticlePoints",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Content", "Title" },
                values: new object[] { "Business casual.", "Dress Code" });

            migrationBuilder.UpdateData(
                table: "ArticlePoints",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Content", "Title" },
                values: new object[] { "Allowed 2 days a week.", "Remote Work" });

            migrationBuilder.UpdateData(
                table: "articles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Introduction", "Title" },
                values: new object[] { "Overview of company rules.", "Company Policies" });

            migrationBuilder.UpdateData(
                table: "articles",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Introduction", "Title" },
                values: new object[] { "List of holidays for 2025.", "Holiday Schedule" });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 12349L,
                column: "position",
                value: "Analista nivel 3");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123456L,
                column: "position",
                value: "Analista nivel 2");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123462L,
                column: "position",
                value: "Gerente de proyectos");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123473L,
                column: "position",
                value: "CallCenter nivel 1");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123495L,
                column: "position",
                value: "Técnico de operaciones");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123525L,
                column: "position",
                value: "Analista nivel 1");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123529L,
                column: "position",
                value: "Consultor financiero");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123541L,
                column: "position",
                value: "Técnico de operaciones");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123643L,
                column: "position",
                value: "Gerente de proyectos");

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 654321L,
                column: "position",
                value: "Analista nivel 3");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 106,
                column: "observations",
                value: "Desarrollo módulo reportes");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 112,
                column: "observations",
                value: "Corrección de errores");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 114,
                column: "observations",
                value: "Planificación trimestral");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 117,
                column: "observations",
                value: "Atención extendida clientes");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 128,
                column: "observations",
                value: "Reunión clientes");

            migrationBuilder.UpdateData(
                table: "extra_hours",
                keyColumn: "registry",
                keyValue: 135,
                column: "observations",
                value: "Mantenimiento sistema horas extra");

            migrationBuilder.UpdateData(
                table: "projects",
                keyColumn: "id",
                keyValue: 1L,
                columns: new[] { "client_name", "description", "name" },
                values: new object[] { "Synaptica Corp", "Migrating to .NET 9 and modernizing frontend", "Synaptica.NET Upgrade" });

            migrationBuilder.UpdateData(
                table: "projects",
                keyColumn: "id",
                keyValue: 2L,
                columns: new[] { "client_name", "description", "name" },
                values: new object[] { "Internal", "New system for managing employee hours", "HR Management System" });
        }
    }
}
