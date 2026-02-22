using Synaptica.API.Data;
using Synaptica.API.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Synaptica.API.Controller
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
            var prospects = await _context.Prospects
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
            return Ok(prospects);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var prospect = await _context.Prospects.FindAsync(id);
            if (prospect == null) return NotFound();
            return Ok(prospect);
        }

        [HttpPost]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Create([FromBody] Prospect prospect)
        {
            prospect.CreatedAt = DateTime.UtcNow;
            _context.Prospects.Add(prospect);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = prospect.Id }, new {
                id = prospect.Id,
                company = prospect.Company,
                contactName = prospect.ContactName,
                stage = prospect.Stage,
                message = "Prospecto creado exitosamente"
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Update(long id, [FromBody] Prospect prospect)
        {
            if (id != prospect.Id) return BadRequest();

            var existingProspect = await _context.Prospects.FindAsync(id);
            if (existingProspect == null) return NotFound();

            existingProspect.Company = prospect.Company;
            existingProspect.ContactName = prospect.ContactName;
            existingProspect.Email = prospect.Email;
            existingProspect.Phone = prospect.Phone;
            existingProspect.Channel = prospect.Channel;
            existingProspect.Stage = prospect.Stage;
            existingProspect.ExpectedValue = prospect.ExpectedValue;
            existingProspect.LastContactDate = prospect.LastContactDate;
            existingProspect.Notes = prospect.Notes;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Prospects.Any(p => p.Id == id)) return NotFound();
                throw;
            }
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Delete(long id)
        {
            var prospect = await _context.Prospects.FindAsync(id);
            if (prospect == null) return NotFound();
            _context.Prospects.Remove(prospect);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
