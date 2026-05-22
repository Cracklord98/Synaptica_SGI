using Synaptica.API.Data;
using Synaptica.API.Model;
using Synaptica.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Synaptica.API.Repositories.Implementations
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
            return await _context.Projects.AsNoTracking()
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        public async Task<Project?> GetByIdAsync(long id)
        {
            return await _context.Projects.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<Project> CreateAsync(Project project)
        {
            project.CreatedAt = DateTime.UtcNow;
            project.UpdatedAt = DateTime.UtcNow;
            _context.Projects.Add(project);
            await _context.SaveChangesAsync();
            return project;
        }

        public async Task<Project> UpdateAsync(Project project)
        {
            project.UpdatedAt = DateTime.UtcNow;
            _context.Projects.Update(project);
            await _context.SaveChangesAsync();
            return project;
        }

        public async Task<bool> DeleteAsync(long id)
        {
            var project = await _context.Projects.FindAsync(id);
            if (project == null) return false;

            _context.Projects.Remove(project);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<Project>> GetByStatusAsync(string status)
        {
            return await _context.Projects.AsNoTracking()
                .Where(p => p.Status == status)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        public async Task<IEnumerable<Project>> GetProjectsWithAssignmentsAsync()
        {
            return await _context.Projects.AsNoTracking()
                .Include(p => p.Assignments!)
                    .ThenInclude(a => a.Employee)
                .Include(p => p.Activities)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        public async Task<Project?> GetProjectWithDetailsAsync(long id)
        {
            return await _context.Projects.AsNoTracking()
                .Include(p => p.Assignments!)
                    .ThenInclude(a => a.Employee)
                .Include(p => p.Activities!)
                    .ThenInclude(a => a.Employee)
                .FirstOrDefaultAsync(p => p.Id == id);
        }
    }
}
