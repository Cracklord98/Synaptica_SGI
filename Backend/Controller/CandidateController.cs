using Synaptica.API.Data;
using Synaptica.API.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Synaptica.API.Controller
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
            var candidates = await _context.Candidates
                .Include(c => c.Vacancy)
                .OrderByDescending(c => c.AppliedAt)
                .ToListAsync();
            return Ok(candidates);
        }

        [HttpGet("by-vacancy/{vacancyId}")]
        public async Task<IActionResult> GetByVacancy(long vacancyId)
        {
            var candidates = await _context.Candidates
                .Where(c => c.VacancyId == vacancyId)
                .ToListAsync();
            return Ok(candidates);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var candidate = await _context.Candidates
                .Include(c => c.Vacancy)
                .FirstOrDefaultAsync(c => c.Id == id);
            if (candidate == null) return NotFound();
            return Ok(candidate);
        }

        [HttpPost]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Create([FromBody] Candidate candidate)
        {
            candidate.AppliedAt = DateTime.UtcNow;
            _context.Candidates.Add(candidate);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = candidate.Id }, candidate);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Update(long id, [FromBody] Candidate candidate)
        {
            var existing = await _context.Candidates.FindAsync(id);
            if (existing == null) return NotFound();

            existing.Name = candidate.Name;
            existing.Email = candidate.Email;
            existing.Phone = candidate.Phone;
            existing.Position = candidate.Position;
            existing.Stage = candidate.Stage;
            existing.Rating = candidate.Rating;
            existing.Source = candidate.Source;
            existing.Notes = candidate.Notes;
            existing.VacancyId = candidate.VacancyId;

            await _context.SaveChangesAsync();
            return Ok(existing);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Delete(long id)
        {
            var candidate = await _context.Candidates.FindAsync(id);
            if (candidate == null) return NotFound();
            _context.Candidates.Remove(candidate);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
