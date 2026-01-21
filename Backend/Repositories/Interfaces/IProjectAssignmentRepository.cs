using ExtraHours.API.Model;

namespace ExtraHours.API.Repositories.Interfaces
{
    public interface IProjectAssignmentRepository
    {
        Task<IEnumerable<ProjectAssignment>> GetAllAsync();
        Task<ProjectAssignment?> GetByIdAsync(long id);
        Task<ProjectAssignment> CreateAsync(ProjectAssignment assignment);
        Task<ProjectAssignment> UpdateAsync(ProjectAssignment assignment);
        Task<bool> DeleteAsync(long id);
        Task<IEnumerable<ProjectAssignment>> GetByProjectIdAsync(long projectId);
        Task<IEnumerable<ProjectAssignment>> GetByEmployeeIdAsync(long employeeId);
        Task<IEnumerable<ProjectAssignment>> GetActiveAssignmentsByEmployeeAsync(long employeeId);
        Task<ProjectAssignment?> GetAssignmentAsync(long projectId, long employeeId);
    }
}
