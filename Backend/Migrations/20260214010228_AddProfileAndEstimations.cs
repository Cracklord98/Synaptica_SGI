using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace ExtraHours.API.Migrations
{
    /// <inheritdoc />
    public partial class AddProfileAndEstimations : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "bio",
                table: "users",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "photo_url",
                table: "users",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "phrase",
                table: "users",
                type: "text",
                nullable: true);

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
                    raw_data_json = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_estimations", x => x.id);
                });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 1L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 2L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 3L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 4L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 5L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 12349L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 123456L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 123462L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 123473L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 123495L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 123525L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 123529L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 123541L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 123643L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });

            migrationBuilder.UpdateData(
                table: "users",
                keyColumn: "id",
                keyValue: 654321L,
                columns: new[] { "bio", "photo_url", "phrase" },
                values: new object[] { null, null, null });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "estimations");

            migrationBuilder.DropColumn(
                name: "bio",
                table: "users");

            migrationBuilder.DropColumn(
                name: "photo_url",
                table: "users");

            migrationBuilder.DropColumn(
                name: "phrase",
                table: "users");
        }
    }
}
