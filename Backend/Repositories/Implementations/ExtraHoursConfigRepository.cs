using Synaptica.API.Data;
using Synaptica.API.Model;
using Synaptica.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Synaptica.API.Repositories.Implementations
{
    public class ExtraHoursConfigRepository : IExtraHoursConfigRepository
    {
        private readonly AppDbContext _context;

        public ExtraHoursConfigRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<ExtraHoursConfig?> GetConfigAsync()
        {
            return await _context.ExtraHoursConfigs.FirstOrDefaultAsync();
        }

        public async Task<ExtraHoursConfig> UpdateConfigAsync(ExtraHoursConfig config)
        {
            _context.ExtraHoursConfigs.Update(config);
            await _context.SaveChangesAsync();
            return config;
        }
    }
}
