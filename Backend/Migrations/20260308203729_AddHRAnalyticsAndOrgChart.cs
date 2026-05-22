using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Synaptica.API.Migrations
{
    /// <inheritdoc />
    public partial class AddHRAnalyticsAndOrgChart : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "EngagementScore",
                table: "employees",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "LeadershipScore",
                table: "employees",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "Opportunities",
                table: "employees",
                type: "character varying(500)",
                maxLength: 500,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "RiskLevel",
                table: "employees",
                type: "character varying(20)",
                maxLength: 20,
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "SoftSkillScore",
                table: "employees",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "Strengths",
                table: "employees",
                type: "character varying(500)",
                maxLength: 500,
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "TechnicalSkillScore",
                table: "employees",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "CulturalFitScore",
                table: "candidates",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "Opportunities",
                table: "candidates",
                type: "character varying(500)",
                maxLength: 500,
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "ProblemSolvingScore",
                table: "candidates",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "SoftSkillsScore",
                table: "candidates",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "Strengths",
                table: "candidates",
                type: "character varying(500)",
                maxLength: 500,
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "TechnicalScore",
                table: "candidates",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.UpdateData(
                table: "candidates",
                keyColumn: "id",
                keyValue: 1L,
                columns: new[] { "CulturalFitScore", "Opportunities", "ProblemSolvingScore", "SoftSkillsScore", "Strengths", "TechnicalScore" },
                values: new object[] { 0, null, 0, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "candidates",
                keyColumn: "id",
                keyValue: 2L,
                columns: new[] { "CulturalFitScore", "Opportunities", "ProblemSolvingScore", "SoftSkillsScore", "Strengths", "TechnicalScore" },
                values: new object[] { 0, null, 0, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 12349L,
                columns: new[] { "EngagementScore", "LeadershipScore", "Opportunities", "RiskLevel", "SoftSkillScore", "Strengths", "TechnicalSkillScore" },
                values: new object[] { 0, 0, null, null, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123456L,
                columns: new[] { "EngagementScore", "LeadershipScore", "Opportunities", "RiskLevel", "SoftSkillScore", "Strengths", "TechnicalSkillScore" },
                values: new object[] { 0, 0, null, null, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123462L,
                columns: new[] { "EngagementScore", "LeadershipScore", "Opportunities", "RiskLevel", "SoftSkillScore", "Strengths", "TechnicalSkillScore" },
                values: new object[] { 0, 0, null, null, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123473L,
                columns: new[] { "EngagementScore", "LeadershipScore", "Opportunities", "RiskLevel", "SoftSkillScore", "Strengths", "TechnicalSkillScore" },
                values: new object[] { 0, 0, null, null, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123495L,
                columns: new[] { "EngagementScore", "LeadershipScore", "Opportunities", "RiskLevel", "SoftSkillScore", "Strengths", "TechnicalSkillScore" },
                values: new object[] { 0, 0, null, null, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123525L,
                columns: new[] { "EngagementScore", "LeadershipScore", "Opportunities", "RiskLevel", "SoftSkillScore", "Strengths", "TechnicalSkillScore" },
                values: new object[] { 0, 0, null, null, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123529L,
                columns: new[] { "EngagementScore", "LeadershipScore", "Opportunities", "RiskLevel", "SoftSkillScore", "Strengths", "TechnicalSkillScore" },
                values: new object[] { 0, 0, null, null, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123541L,
                columns: new[] { "EngagementScore", "LeadershipScore", "Opportunities", "RiskLevel", "SoftSkillScore", "Strengths", "TechnicalSkillScore" },
                values: new object[] { 0, 0, null, null, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 123643L,
                columns: new[] { "EngagementScore", "LeadershipScore", "Opportunities", "RiskLevel", "SoftSkillScore", "Strengths", "TechnicalSkillScore" },
                values: new object[] { 0, 0, null, null, 0, null, 0 });

            migrationBuilder.UpdateData(
                table: "employees",
                keyColumn: "id",
                keyValue: 654321L,
                columns: new[] { "EngagementScore", "LeadershipScore", "Opportunities", "RiskLevel", "SoftSkillScore", "Strengths", "TechnicalSkillScore" },
                values: new object[] { 0, 0, null, null, 0, null, 0 });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "EngagementScore",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "LeadershipScore",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "Opportunities",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "RiskLevel",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "SoftSkillScore",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "Strengths",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "TechnicalSkillScore",
                table: "employees");

            migrationBuilder.DropColumn(
                name: "CulturalFitScore",
                table: "candidates");

            migrationBuilder.DropColumn(
                name: "Opportunities",
                table: "candidates");

            migrationBuilder.DropColumn(
                name: "ProblemSolvingScore",
                table: "candidates");

            migrationBuilder.DropColumn(
                name: "SoftSkillsScore",
                table: "candidates");

            migrationBuilder.DropColumn(
                name: "Strengths",
                table: "candidates");

            migrationBuilder.DropColumn(
                name: "TechnicalScore",
                table: "candidates");
        }
    }
}
