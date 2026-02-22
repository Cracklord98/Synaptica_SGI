using Synaptica.API.Model;
using Synaptica.API.Service.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Synaptica.API.Controller
{
    [Route("api/projects")]
    [ApiController]
    [Authorize]
    public class ProjectController : ControllerBase
    {
        private readonly IProjectService _projectService;
        private readonly IProjectAssignmentService _assignmentService;

        public ProjectController(IProjectService projectService, IProjectAssignmentService assignmentService)
        {
            _projectService = projectService;
            _assignmentService = assignmentService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllProjects()
        {
            var projects = await _projectService.GetAllProjectsAsync();
            return Ok(projects);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetProjectById(long id)
        {
            var project = await _projectService.GetProjectByIdAsync(id);
            if (project == null)
                return NotFound(new { error = "Proyecto no encontrado" });
            return Ok(project);
        }

        [HttpGet("{id}/details")]
        public async Task<IActionResult> GetProjectDetails(long id)
        {
            var project = await _projectService.GetProjectWithDetailsAsync(id);
            if (project == null)
                return NotFound(new { error = "Proyecto no encontrado" });

            return Ok(new
            {
                id = project.Id,
                name = project.Name,
                description = project.Description,
                clientName = project.ClientName,
                startDate = project.StartDate?.ToString("yyyy-MM-dd"),
                endDate = project.EndDate?.ToString("yyyy-MM-dd"),
                status = project.Status,
                budgetHours = project.BudgetHours,
                createdAt = project.CreatedAt,
                assignments = project.Assignments?.Select(a => new
                {
                    id = a.Id,
                    employeeId = a.EmployeeId,
                    employeeName = a.Employee?.name,
                    role = a.Role,
                    assignedHours = a.AssignedHours,
                    isActive = a.IsActive
                }),
                activities = project.Activities?.Select(a => new
                {
                    id = a.Id,
                    title = a.Title,
                    employeeId = a.EmployeeId,
                    employeeName = a.Employee?.name,
                    status = a.Status,
                    estimatedHours = a.EstimatedHours,
                    actualHours = a.ActualHours,
                    scheduledDate = a.ScheduledDate.ToString("yyyy-MM-dd"),
                    dueDate = a.DueDate?.ToString("yyyy-MM-dd")
                })
            });
        }

        [HttpGet("{id}/statistics")]
        public async Task<IActionResult> GetProjectStatistics(long id)
        {
            var stats = await _projectService.GetProjectStatisticsAsync(id);
            return Ok(stats);
        }

        [HttpGet("statistics")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> GetAllProjectsStatistics()
        {
            var stats = await _projectService.GetAllProjectsStatisticsAsync();
            return Ok(stats);
        }

        [HttpGet("with-assignments")]
        public async Task<IActionResult> GetProjectsWithAssignments()
        {
            var projects = await _projectService.GetProjectsWithAssignmentsAsync();
            return Ok(projects.Select(p => new
            {
                id = p.Id,
                name = p.Name,
                description = p.Description,
                clientName = p.ClientName,
                status = p.Status,
                startDate = p.StartDate?.ToString("yyyy-MM-dd"),
                endDate = p.EndDate?.ToString("yyyy-MM-dd"),
                budgetHours = p.BudgetHours,
                teamSize = p.Assignments?.Count(a => a.IsActive) ?? 0,
                activitiesCount = p.Activities?.Count() ?? 0,
                totalHoursWorked = p.Activities?.Sum(a => a.ActualHours) ?? 0,
                assignments = p.Assignments?.Select(a => new
                {
                    id = a.Id,
                    employeeId = a.EmployeeId,
                    employeeName = a.Employee != null ? a.Employee.name : null,
                    role = a.Role,
                    assignedHours = a.AssignedHours,
                    isActive = a.IsActive
                }) ?? Enumerable.Empty<object>()
            }));
        }

        [HttpGet("by-status/{status}")]
        public async Task<IActionResult> GetProjectsByStatus(string status)
        {
            var projects = await _projectService.GetProjectsByStatusAsync(status);
            return Ok(projects);
        }

        [HttpPost]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> CreateProject([FromBody] Project project)
        {
            if (project == null)
                return BadRequest(new { error = "Datos del proyecto no pueden ser nulos" });

            if (string.IsNullOrEmpty(project.Name))
                return BadRequest(new { error = "El nombre del proyecto es requerido" });

            var created = await _projectService.CreateProjectAsync(project);
            
            return Created($"/api/projects/{created.Id}", new { 
                id = created.Id,
                name = created.Name,
                clientName = created.ClientName,
                status = created.Status,
                message = "Proyecto creado exitosamente"
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> UpdateProject(long id, [FromBody] Project project)
        {
            var existing = await _projectService.GetProjectByIdAsync(id);
            if (existing == null)
                return NotFound(new { error = "Proyecto no encontrado" });

            existing.Name = project.Name;
            existing.Description = project.Description;
            existing.ClientName = project.ClientName;
            existing.StartDate = project.StartDate;
            existing.EndDate = project.EndDate;
            existing.Status = project.Status;
            existing.BudgetHours = project.BudgetHours;

            var updated = await _projectService.UpdateProjectAsync(existing);
            
            return Ok(new {
                id = updated.Id,
                name = updated.Name,
                status = updated.Status,
                message = "Proyecto actualizado exitosamente"
            });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "superusuario")]
        public async Task<IActionResult> DeleteProject(long id)
        {
            var deleted = await _projectService.DeleteProjectAsync(id);
            if (!deleted)
                return NotFound(new { error = "Proyecto no encontrado" });

            return Ok(new { message = "Proyecto eliminado exitosamente" });
        }

        // Project Assignments endpoints
        [HttpGet("{projectId}/assignments")]
        public async Task<IActionResult> GetProjectAssignments(long projectId)
        {
            var assignments = await _assignmentService.GetAssignmentsByProjectAsync(projectId);
            return Ok(assignments.Select(a => new
            {
                id = a.Id,
                projectId = a.ProjectId,
                employeeId = a.EmployeeId,
                employeeName = a.Employee?.name,
                role = a.Role,
                assignedHours = a.AssignedHours,
                startDate = a.StartDate.ToString("yyyy-MM-dd"),
                endDate = a.EndDate?.ToString("yyyy-MM-dd"),
                isActive = a.IsActive
            }));
        }

        [HttpPost("{projectId}/assignments")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> AssignEmployee(long projectId, [FromBody] ProjectAssignment assignment)
        {
            assignment.ProjectId = projectId;

            try
            {
                var created = await _assignmentService.CreateAssignmentAsync(assignment);
                return Created($"/api/projects/{projectId}/assignments/{created.Id}", created);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpPut("assignments/{id}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> UpdateAssignment(long id, [FromBody] ProjectAssignment assignment)
        {
            var existing = await _assignmentService.GetAssignmentByIdAsync(id);
            if (existing == null)
                return NotFound(new { error = "Asignación no encontrada" });

            existing.Role = assignment.Role;
            existing.AssignedHours = assignment.AssignedHours;
            existing.EndDate = assignment.EndDate;
            existing.IsActive = assignment.IsActive;

            var updated = await _assignmentService.UpdateAssignmentAsync(existing);
            return Ok(updated);
        }

        [HttpDelete("assignments/{id}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> RemoveAssignment(long id)
        {
            var deleted = await _assignmentService.DeleteAssignmentAsync(id);
            if (!deleted)
                return NotFound(new { error = "Asignación no encontrada" });

            return Ok(new { message = "Asignación eliminada exitosamente" });
        }
    }
}
