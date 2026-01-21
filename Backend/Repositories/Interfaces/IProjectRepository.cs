using ExtraHours.API.Model;

namespace ExtraHours.API.Repositories.Interfaces
{
    public interface IProjectRepository
    {
        Task<IEnumerable<Project>> GetAllAsync();
        Task<Project?> GetByIdAsync(long id);
        Task<Project> CreateAsync(Project project);
        Task<Project> UpdateAsync(Project project);
        Task<bool> DeleteAsync(long id);
        Task<IEnumerable<Project>> GetByStatusAsync(string status);
        Task<IEnumerable<Project>> GetProjectsWithAssignmentsAsync();
        Task<Project?> GetProjectWithDetailsAsync(long id);
    }
}
