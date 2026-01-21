using ExtraHours.API.Model;
using ExtraHours.API.Repositories.Interfaces;
using ExtraHours.API.Service.Interface;

namespace ExtraHours.API.Service.Implementations
{
    public class ProjectAssignmentService : IProjectAssignmentService
    {
        private readonly IProjectAssignmentRepository _assignmentRepository;

        public ProjectAssignmentService(IProjectAssignmentRepository assignmentRepository)
        {
            _assignmentRepository = assignmentRepository;
        }

        public async Task<IEnumerable<ProjectAssignment>> GetAllAssignmentsAsync()
        {
            return await _assignmentRepository.GetAllAsync();
        }

        public async Task<ProjectAssignment?> GetAssignmentByIdAsync(long id)
        {
            return await _assignmentRepository.GetByIdAsync(id);
        }

        public async Task<ProjectAssignment> CreateAssignmentAsync(ProjectAssignment assignment)
        {
            // Check if assignment already exists
            var existing = await _assignmentRepository.GetAssignmentAsync(assignment.ProjectId, assignment.EmployeeId);
            if (existing != null)
            {
                throw new InvalidOperationException("El empleado ya está asignado a este proyecto");
            }
            return await _assignmentRepository.CreateAsync(assignment);
        }

        public async Task<ProjectAssignment> UpdateAssignmentAsync(ProjectAssignment assignment)
        {
            return await _assignmentRepository.UpdateAsync(assignment);
        }

        public async Task<bool> DeleteAssignmentAsync(long id)
        {
            return await _assignmentRepository.DeleteAsync(id);
        }

        public async Task<IEnumerable<ProjectAssignment>> GetAssignmentsByProjectAsync(long projectId)
        {
            return await _assignmentRepository.GetByProjectIdAsync(projectId);
        }

        public async Task<IEnumerable<ProjectAssignment>> GetAssignmentsByEmployeeAsync(long employeeId)
        {
            return await _assignmentRepository.GetByEmployeeIdAsync(employeeId);
        }

        public async Task<IEnumerable<ProjectAssignment>> GetActiveAssignmentsByEmployeeAsync(long employeeId)
        {
            return await _assignmentRepository.GetActiveAssignmentsByEmployeeAsync(employeeId);
        }
    }
}
