using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ExtraHours.API.Data;
using ExtraHours.API.Model;

namespace ExtraHours.API.Controller
{
    [Route("api/marketing/cases")]
    [ApiController]
    public class MarketingCaseController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MarketingCaseController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var cases = await _context.marketingCases
                .OrderByDescending(c => c.CreatedAt)
                .ToListAsync();
            return Ok(cases);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var marketingCase = await _context.marketingCases.FindAsync(id);
            if (marketingCase == null) return NotFound();
            return Ok(marketingCase);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] MarketingCase marketingCase)
        {
            marketingCase.CreatedAt = DateTime.UtcNow;
            _context.marketingCases.Add(marketingCase);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = marketingCase.Id }, marketingCase);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(long id, [FromBody] MarketingCase marketingCase)
        {
            var existing = await _context.marketingCases.FindAsync(id);
            if (existing == null) return NotFound();

            existing.Client = marketingCase.Client;
            existing.Industry = marketingCase.Industry;
            existing.Challenge = marketingCase.Challenge;
            existing.Solution = marketingCase.Solution;
            existing.Results = marketingCase.Results;
            existing.Testimonial = marketingCase.Testimonial;
            existing.ProjectValue = marketingCase.ProjectValue;

            await _context.SaveChangesAsync();
            return Ok(existing);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            var marketingCase = await _context.marketingCases.FindAsync(id);
            if (marketingCase == null) return NotFound();

            _context.marketingCases.Remove(marketingCase);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
