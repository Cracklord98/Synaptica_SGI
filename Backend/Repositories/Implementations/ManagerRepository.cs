using Synaptica.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;
using Synaptica.API.Data;
using Synaptica.API.Model;

namespace Synaptica.API.Repositories.Implementations
{
    public class ManagerRepository : IManagerRepository
    {
        private readonly AppDbContext _context;

        public ManagerRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Manager?> GetByIdAsync(long id)
        {
            return await _context.Managers
       .Where(m => m.manager_id == id)
       .FirstOrDefaultAsync();
        }

        public async Task<List<Manager>> GetAllAsync()
        {
            return await _context.Managers.ToListAsync();
        }

        public async Task AddAsync(Manager manager)
        {
            await _context.Managers.AddAsync(manager);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(Manager manager)
        {
            _context.Managers.Update(manager);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(long manager_id)
        {
            var manager = await _context.Managers.FindAsync(manager_id);
            if (manager != null)
            {
                _context.Managers.Remove(manager);
                await _context.SaveChangesAsync();
            }
        }
    }
}
