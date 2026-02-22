using Synaptica.API.Data;
using Synaptica.API.Model;
using Synaptica.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Synaptica.API.Repositories.Implementations
{
    public class ProjectAssignmentRepository : IProjectAssignmentRepository
    {
        private readonly AppDbContext _context;

        public ProjectAssignmentRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<ProjectAssignment>> GetAllAsync()
        {
            return await _context.ProjectAssignments
                .Include(pa => pa.Project)
                .Include(pa => pa.Employee)
                .ToListAsync();
        }

        public async Task<ProjectAssignment?> GetByIdAsync(long id)
        {
            return await _context.ProjectAssignments
                .Include(pa => pa.Project)
                .Include(pa => pa.Employee)
                .FirstOrDefaultAsync(pa => pa.Id == id);
        }

        public async Task<ProjectAssignment> CreateAsync(ProjectAssignment assignment)
        {
            assignment.CreatedAt = DateTime.UtcNow;
            _context.ProjectAssignments.Add(assignment);
            await _context.SaveChangesAsync();
            return assignment;
        }

        public async Task<ProjectAssignment> UpdateAsync(ProjectAssignment assignment)
        {
            _context.ProjectAssignments.Update(assignment);
            await _context.SaveChangesAsync();
            return assignment;
        }

        public async Task<bool> DeleteAsync(long id)
        {
            var assignment = await _context.ProjectAssignments.FindAsync(id);
            if (assignment == null) return false;

            _context.ProjectAssignments.Remove(assignment);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<ProjectAssignment>> GetByProjectIdAsync(long projectId)
        {
            return await _context.ProjectAssignments
                .Include(pa => pa.Employee)
                .Where(pa => pa.ProjectId == projectId)
                .ToListAsync();
        }

        public async Task<IEnumerable<ProjectAssignment>> GetByEmployeeIdAsync(long employeeId)
        {
            return await _context.ProjectAssignments
                .Include(pa => pa.Project)
                .Where(pa => pa.EmployeeId == employeeId)
                .ToListAsync();
        }

        public async Task<IEnumerable<ProjectAssignment>> GetActiveAssignmentsByEmployeeAsync(long employeeId)
        {
            return await _context.ProjectAssignments
                .Include(pa => pa.Project)
                .Where(pa => pa.EmployeeId == employeeId && pa.IsActive)
                .ToListAsync();
        }

        public async Task<ProjectAssignment?> GetAssignmentAsync(long projectId, long employeeId)
        {
            return await _context.ProjectAssignments
                .Include(pa => pa.Project)
                .Include(pa => pa.Employee)
                .FirstOrDefaultAsync(pa => pa.ProjectId == projectId && pa.EmployeeId == employeeId);
        }
    }
}
