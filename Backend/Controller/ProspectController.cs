using ExtraHours.API.Data;
using ExtraHours.API.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ExtraHours.API.Controller
{
    [Route("api/marketing/prospects")]
    [ApiController]
    [Authorize]
    public class ProspectController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProspectController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var prospects = await _context.prospects
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
            return Ok(prospects);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var prospect = await _context.prospects.FindAsync(id);
            if (prospect == null) return NotFound();
            return Ok(prospect);
        }

        [HttpPost]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> Create([FromBody] Prospect prospect)
        {
            prospect.CreatedAt = DateTime.UtcNow;
            _context.prospects.Add(prospect);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = prospect.Id }, prospect);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> Update(long id, [FromBody] Prospect prospect)
        {
            if (id != prospect.Id) return BadRequest();
            _context.Entry(prospect).State = EntityState.Modified;
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.prospects.Any(p => p.Id == id)) return NotFound();
                throw;
            }
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> Delete(long id)
        {
            var prospect = await _context.prospects.FindAsync(id);
            if (prospect == null) return NotFound();
            _context.prospects.Remove(prospect);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
