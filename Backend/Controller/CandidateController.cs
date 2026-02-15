using ExtraHours.API.Data;
using ExtraHours.API.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ExtraHours.API.Controller
{
    [Route("api/hr/candidates")]
    [ApiController]
    [Authorize]
    public class CandidateController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CandidateController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var candidates = await _context.candidates
                .Include(c => c.Vacancy)
                .OrderByDescending(c => c.AppliedAt)
                .ToListAsync();
            return Ok(candidates);
        }

        [HttpGet("by-vacancy/{vacancyId}")]
        public async Task<IActionResult> GetByVacancy(long vacancyId)
        {
            var candidates = await _context.candidates
                .Where(c => c.VacancyId == vacancyId)
                .ToListAsync();
            return Ok(candidates);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var candidate = await _context.candidates
                .Include(c => c.Vacancy)
                .FirstOrDefaultAsync(c => c.Id == id);
            if (candidate == null) return NotFound();
            return Ok(candidate);
        }

        [HttpPost]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> Create([FromBody] Candidate candidate)
        {
            candidate.AppliedAt = DateTime.UtcNow;
            _context.candidates.Add(candidate);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = candidate.Id }, candidate);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> Update(long id, [FromBody] Candidate candidate)
        {
            if (id != candidate.Id) return BadRequest();
            _context.Entry(candidate).State = EntityState.Modified;
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.candidates.Any(c => c.Id == id)) return NotFound();
                throw;
            }
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> Delete(long id)
        {
            var candidate = await _context.candidates.FindAsync(id);
            if (candidate == null) return NotFound();
            _context.candidates.Remove(candidate);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
