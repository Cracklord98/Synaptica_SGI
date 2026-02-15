using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ExtraHours.API.Data;
using ExtraHours.API.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ExtraHours.API.Controllers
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
            return await _context.estimations.OrderByDescending(e => e.CreatedAt).ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Estimation>> GetEstimation(int id)
        {
            var estimation = await _context.estimations.FindAsync(id);
            if (estimation == null) return NotFound();
            return estimation;
        }

        [HttpPost]
        public async Task<ActionResult<Estimation>> CreateEstimation(Estimation estimation)
        {
            estimation.CreatedAt = DateTime.UtcNow;
            _context.estimations.Add(estimation);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetEstimation), new { id = estimation.Id }, estimation);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEstimation(int id)
        {
            var estimation = await _context.estimations.FindAsync(id);
            if (estimation == null) return NotFound();
            _context.estimations.Remove(estimation);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
