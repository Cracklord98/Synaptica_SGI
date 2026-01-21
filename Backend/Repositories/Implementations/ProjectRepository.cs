using ExtraHours.API.Data;
using ExtraHours.API.Model;
using ExtraHours.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace ExtraHours.API.Repositories.Implementations
{
    public class ProjectRepository : IProjectRepository
    {
        private readonly AppDbContext _context;

        public ProjectRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Project>> GetAllAsync()
        {
            return await _context.projects
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        public async Task<Project?> GetByIdAsync(long id)
        {
            return await _context.projects.FindAsync(id);
        }

        public async Task<Project> CreateAsync(Project project)
        {
            project.CreatedAt = DateTime.UtcNow;
            project.UpdatedAt = DateTime.UtcNow;
            _context.projects.Add(project);
            await _context.SaveChangesAsync();
            return project;
        }

        public async Task<Project> UpdateAsync(Project project)
        {
            project.UpdatedAt = DateTime.UtcNow;
            _context.projects.Update(project);
            await _context.SaveChangesAsync();
            return project;
        }

        public async Task<bool> DeleteAsync(long id)
        {
            var project = await _context.projects.FindAsync(id);
            if (project == null) return false;

            _context.projects.Remove(project);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<Project>> GetByStatusAsync(string status)
        {
            return await _context.projects
                .Where(p => p.Status == status)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        public async Task<IEnumerable<Project>> GetProjectsWithAssignmentsAsync()
        {
            return await _context.projects
                .Include(p => p.Assignments!)
                    .ThenInclude(a => a.Employee)
                .Include(p => p.Activities)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        public async Task<Project?> GetProjectWithDetailsAsync(long id)
        {
            return await _context.projects
                .Include(p => p.Assignments!)
                    .ThenInclude(a => a.Employee)
                .Include(p => p.Activities!)
                    .ThenInclude(a => a.Employee)
                .FirstOrDefaultAsync(p => p.Id == id);
        }
    }
}
