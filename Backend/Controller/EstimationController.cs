using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Synaptica.API.Data;
using Synaptica.API.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Synaptica.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EstimationController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EstimationController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Estimation>>> GetEstimations()
        {
            return await _context.Estimations.OrderByDescending(e => e.CreatedAt).ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Estimation>> GetEstimation(int id)
        {
            var estimation = await _context.Estimations.FindAsync(id);
            if (estimation == null) return NotFound();
            return estimation;
        }

        [HttpGet("project/{projectId}")]
        public async Task<ActionResult<IEnumerable<Estimation>>> GetEstimationsByProject(long projectId)
        {
            return await _context.Estimations
                .Where(e => e.ProjectId == projectId)
                .OrderByDescending(e => e.CreatedAt)
                .ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<Estimation>> CreateEstimation(Estimation estimation)
        {
            estimation.CreatedAt = DateTime.UtcNow;
            _context.Estimations.Add(estimation);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetEstimation), new { id = estimation.Id }, estimation);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEstimation(int id)
        {
            var estimation = await _context.Estimations.FindAsync(id);
            if (estimation == null) return NotFound();
            _context.Estimations.Remove(estimation);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
