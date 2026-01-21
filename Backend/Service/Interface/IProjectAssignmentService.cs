using ExtraHours.API.Model;

namespace ExtraHours.API.Service.Interface
{
    public interface IProjectAssignmentService
    {
        Task<IEnumerable<ProjectAssignment>> GetAllAssignmentsAsync();
        Task<ProjectAssignment?> GetAssignmentByIdAsync(long id);
        Task<ProjectAssignment> CreateAssignmentAsync(ProjectAssignment assignment);
        Task<ProjectAssignment> UpdateAssignmentAsync(ProjectAssignment assignment);
        Task<bool> DeleteAssignmentAsync(long id);
        Task<IEnumerable<ProjectAssignment>> GetAssignmentsByProjectAsync(long projectId);
        Task<IEnumerable<ProjectAssignment>> GetAssignmentsByEmployeeAsync(long employeeId);
        Task<IEnumerable<ProjectAssignment>> GetActiveAssignmentsByEmployeeAsync(long employeeId);
    }
}
