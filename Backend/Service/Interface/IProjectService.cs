using ExtraHours.API.Model;

namespace ExtraHours.API.Service.Interface
{
    public interface IProjectService
    {
        Task<IEnumerable<Project>> GetAllProjectsAsync();
        Task<Project?> GetProjectByIdAsync(long id);
        Task<Project> CreateProjectAsync(Project project);
        Task<Project> UpdateProjectAsync(Project project);
        Task<bool> DeleteProjectAsync(long id);
        Task<IEnumerable<Project>> GetProjectsByStatusAsync(string status);
        Task<IEnumerable<Project>> GetProjectsWithAssignmentsAsync();
        Task<Project?> GetProjectWithDetailsAsync(long id);
        Task<object> GetProjectStatisticsAsync(long projectId);
        Task<object> GetAllProjectsStatisticsAsync();
    }
}
