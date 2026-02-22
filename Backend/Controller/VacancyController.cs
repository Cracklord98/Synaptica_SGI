using Synaptica.API.Data;
using Synaptica.API.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Synaptica.API.Controller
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
            var vacancies = await _context.Vacancies
                .OrderByDescending(v => v.CreatedAt)
                .ToListAsync();
            return Ok(vacancies);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var vacancy = await _context.Vacancies.FindAsync(id);
            if (vacancy == null) return NotFound();
            return Ok(vacancy);
        }

        [HttpPost]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Create([FromBody] Vacancy vacancy)
        {
            vacancy.CreatedAt = DateTime.UtcNow;
            _context.Vacancies.Add(vacancy);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = vacancy.Id }, vacancy);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Update(long id, [FromBody] Vacancy vacancy)
        {
            var existing = await _context.Vacancies.FindAsync(id);
            if (existing == null) return NotFound();

            existing.Title = vacancy.Title;
            existing.Department = vacancy.Department;
            existing.Location = vacancy.Location;
            existing.Type = vacancy.Type;
            existing.SalaryMin = vacancy.SalaryMin;
            existing.SalaryMax = vacancy.SalaryMax;
            existing.Status = vacancy.Status;
            existing.Priority = vacancy.Priority;
            existing.Description = vacancy.Description;

            await _context.SaveChangesAsync();
            return Ok(existing);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Delete(long id)
        {
            var vacancy = await _context.Vacancies.FindAsync(id);
            if (vacancy == null) return NotFound();
            _context.Vacancies.Remove(vacancy);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
