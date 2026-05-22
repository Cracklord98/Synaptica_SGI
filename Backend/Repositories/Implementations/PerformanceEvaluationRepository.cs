using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Synaptica.API.Data;
using Synaptica.API.Model;
using Synaptica.API.Repositories.Interfaces;

namespace Synaptica.API.Repositories.Implementations
{
    public class PerformanceEvaluationRepository : IPerformanceEvaluationRepository
    {
        private readonly AppDbContext _context;

        public PerformanceEvaluationRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<PerformanceEvaluation?> GetByIdAsync(long id)
        {
            return await _context.PerformanceEvaluations
                .Include(pe => pe.Employee)
                .Include(pe => pe.Evaluator)
                .FirstOrDefaultAsync(pe => pe.Id == id);
        }

        public async Task<PerformanceEvaluation?> GetLatestByEmployeeIdAsync(long employeeId)
        {
            return await _context.PerformanceEvaluations
                .Include(pe => pe.Employee)
                .Include(pe => pe.Evaluator)
                .Where(pe => pe.EmployeeId == employeeId)
                .OrderByDescending(pe => pe.EvaluationDate)
                .FirstOrDefaultAsync();
        }

        public async Task<List<PerformanceEvaluation>> GetByEmployeeIdAsync(long employeeId)
        {
            return await _context.PerformanceEvaluations
                .Include(pe => pe.Employee)
                .Include(pe => pe.Evaluator)
                .Where(pe => pe.EmployeeId == employeeId)
                .OrderByDescending(pe => pe.EvaluationDate)
                .ToListAsync();
        }

        public async Task<List<PerformanceEvaluation>> GetAllAsync()
        {
            return await _context.PerformanceEvaluations
                .Include(pe => pe.Employee)
                .Include(pe => pe.Evaluator)
                .OrderByDescending(pe => pe.EvaluationDate)
                .ToListAsync();
        }

        public async Task<PerformanceEvaluation> AddAsync(PerformanceEvaluation evaluation)
        {
            await _context.PerformanceEvaluations.AddAsync(evaluation);
            await _context.SaveChangesAsync();
            return evaluation;
        }

        public async Task UpdateAsync(PerformanceEvaluation evaluation)
        {
            _context.PerformanceEvaluations.Update(evaluation);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(long id)
        {
            var evaluation = await _context.PerformanceEvaluations.FindAsync(id);
            if (evaluation != null)
            {
                _context.PerformanceEvaluations.Remove(evaluation);
                await _context.SaveChangesAsync();
            }
            else
            {
                throw new KeyNotFoundException("Evaluación de desempeño no encontrada");
            }
        }
    }
}
