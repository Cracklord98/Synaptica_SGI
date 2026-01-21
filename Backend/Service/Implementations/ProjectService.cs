using ExtraHours.API.Model;
using ExtraHours.API.Repositories.Interfaces;
using ExtraHours.API.Service.Interface;

namespace ExtraHours.API.Service.Implementations
{
    public class ProjectService : IProjectService
    {
        private readonly IProjectRepository _projectRepository;
        private readonly IActivityRepository _activityRepository;
        private readonly IProjectAssignmentRepository _assignmentRepository;

        public ProjectService(
            IProjectRepository projectRepository,
            IActivityRepository activityRepository,
            IProjectAssignmentRepository assignmentRepository)
        {
            _projectRepository = projectRepository;
            _activityRepository = activityRepository;
            _assignmentRepository = assignmentRepository;
        }

        public async Task<IEnumerable<Project>> GetAllProjectsAsync()
        {
            return await _projectRepository.GetAllAsync();
        }

        public async Task<Project?> GetProjectByIdAsync(long id)
        {
            return await _projectRepository.GetByIdAsync(id);
        }

        public async Task<Project> CreateProjectAsync(Project project)
        {
            return await _projectRepository.CreateAsync(project);
        }

        public async Task<Project> UpdateProjectAsync(Project project)
        {
            return await _projectRepository.UpdateAsync(project);
        }

        public async Task<bool> DeleteProjectAsync(long id)
        {
            return await _projectRepository.DeleteAsync(id);
        }

        public async Task<IEnumerable<Project>> GetProjectsByStatusAsync(string status)
        {
            return await _projectRepository.GetByStatusAsync(status);
        }

        public async Task<IEnumerable<Project>> GetProjectsWithAssignmentsAsync()
        {
            return await _projectRepository.GetProjectsWithAssignmentsAsync();
        }

        public async Task<Project?> GetProjectWithDetailsAsync(long id)
        {
            return await _projectRepository.GetProjectWithDetailsAsync(id);
        }

        public async Task<object> GetProjectStatisticsAsync(long projectId)
        {
            var project = await _projectRepository.GetProjectWithDetailsAsync(projectId);
            if (project == null) return new { error = "Project not found" };

            var activities = project.Activities ?? new List<Activity>();
            var assignments = project.Assignments ?? new List<ProjectAssignment>();

            var totalEstimatedHours = activities.Sum(a => a.EstimatedHours);
            var totalActualHours = activities.Sum(a => a.ActualHours);
            var completedActivities = activities.Count(a => a.Status == "completed");
            var pendingActivities = activities.Count(a => a.Status == "pending");
            var inProgressActivities = activities.Count(a => a.Status == "in_progress");

            return new
            {
                projectId = project.Id,
                projectName = project.Name,
                status = project.Status,
                budgetHours = project.BudgetHours,
                totalEstimatedHours,
                totalActualHours,
                hoursRemaining = project.BudgetHours.HasValue ? project.BudgetHours.Value - totalActualHours : 0,
                progressPercentage = totalEstimatedHours > 0 ? Math.Round((totalActualHours / totalEstimatedHours) * 100, 2) : 0,
                activitiesStats = new
                {
                    total = activities.Count(),
                    completed = completedActivities,
                    pending = pendingActivities,
                    inProgress = inProgressActivities,
                    completionRate = activities.Any() ? Math.Round((double)completedActivities / activities.Count() * 100, 2) : 0
                },
                teamMembers = assignments.Select(a => new
                {
                    employeeId = a.EmployeeId,
                    employeeName = a.Employee?.name,
                    role = a.Role,
                    assignedHours = a.AssignedHours,
                    isActive = a.IsActive
                }),
                hoursPerEmployee = activities
                    .GroupBy(a => a.EmployeeId)
                    .Select(g => new
                    {
                        employeeId = g.Key,
                        employeeName = g.First().Employee?.name,
                        totalHours = g.Sum(a => a.ActualHours),
                        estimatedHours = g.Sum(a => a.EstimatedHours)
                    })
            };
        }

        public async Task<object> GetAllProjectsStatisticsAsync()
        {
            var projects = await _projectRepository.GetProjectsWithAssignmentsAsync();

            var activeProjects = projects.Count(p => p.Status == "active");
            var completedProjects = projects.Count(p => p.Status == "completed");
            var onHoldProjects = projects.Count(p => p.Status == "on_hold");

            var allActivities = projects.SelectMany(p => p.Activities ?? new List<Activity>()).ToList();
            var totalHoursWorked = allActivities.Sum(a => a.ActualHours);

            return new
            {
                summary = new
                {
                    totalProjects = projects.Count(),
                    activeProjects,
                    completedProjects,
                    onHoldProjects,
                    totalHoursWorked = Math.Round(totalHoursWorked, 2)
                },
                projectsList = projects.Select(p => new
                {
                    id = p.Id,
                    name = p.Name,
                    clientName = p.ClientName,
                    status = p.Status,
                    startDate = p.StartDate,
                    endDate = p.EndDate,
                    budgetHours = p.BudgetHours,
                    actualHours = p.Activities?.Sum(a => a.ActualHours) ?? 0,
                    teamSize = p.Assignments?.Count(a => a.IsActive) ?? 0,
                    activitiesCount = p.Activities?.Count() ?? 0
                }),
                hoursPerProject = projects.Select(p => new
                {
                    projectName = p.Name,
                    hours = p.Activities?.Sum(a => a.ActualHours) ?? 0
                })
            };
        }
    }
}
