using ExtraHours.API.Data;
using ExtraHours.API.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ExtraHours.API.Controller
{
    [Route("api/hr/vacancies")]
    [ApiController]
    [Authorize]
    public class VacancyController : ControllerBase
    {
        private readonly AppDbContext _context;

        public VacancyController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var vacancies = await _context.vacancies
                .OrderByDescending(v => v.CreatedAt)
                .ToListAsync();
            return Ok(vacancies);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var vacancy = await _context.vacancies.FindAsync(id);
            if (vacancy == null) return NotFound();
            return Ok(vacancy);
        }

        [HttpPost]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> Create([FromBody] Vacancy vacancy)
        {
            vacancy.CreatedAt = DateTime.UtcNow;
            _context.vacancies.Add(vacancy);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = vacancy.Id }, vacancy);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> Update(long id, [FromBody] Vacancy vacancy)
        {
            if (id != vacancy.Id) return BadRequest();
            _context.Entry(vacancy).State = EntityState.Modified;
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.vacancies.Any(v => v.Id == id)) return NotFound();
                throw;
            }
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> Delete(long id)
        {
            var vacancy = await _context.vacancies.FindAsync(id);
            if (vacancy == null) return NotFound();
            _context.vacancies.Remove(vacancy);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
