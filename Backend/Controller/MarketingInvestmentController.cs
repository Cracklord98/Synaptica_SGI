using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using Synaptica.API.Data;
using Synaptica.API.Model;

namespace Synaptica.API.Controller
{
    [Route("api/marketing/investments")]
    [ApiController]
    [Authorize]
    public class MarketingInvestmentController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MarketingInvestmentController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] int? year, [FromQuery] int? month, [FromQuery] long? channelId)
        {
            var query = _context.MarketingInvestments
                .Include(i => i.Channel)
                .AsQueryable();

            if (year.HasValue) query = query.Where(i => i.Year == year.Value);
            if (month.HasValue) query = query.Where(i => i.Month == month.Value);
            if (channelId.HasValue) query = query.Where(i => i.ChannelId == channelId.Value);

            var investments = await query
                .OrderByDescending(i => i.Year)
                .ThenByDescending(i => i.Month)
                .ToListAsync();

            return Ok(investments);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var investment = await _context.MarketingInvestments
                .Include(i => i.Channel)
                .FirstOrDefaultAsync(i => i.Id == id);
            if (investment == null) return NotFound();
            return Ok(investment);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] MarketingInvestment investment)
        {
            investment.CreatedAt = DateTime.UtcNow;
            _context.MarketingInvestments.Add(investment);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = investment.Id }, investment);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(long id, [FromBody] MarketingInvestment investment)
        {
            var existing = await _context.MarketingInvestments.FindAsync(id);
            if (existing == null) return NotFound();

            existing.ChannelId = investment.ChannelId;
            existing.Year = investment.Year;
            existing.Month = investment.Month;
            existing.Amount = investment.Amount;
            existing.Notes = investment.Notes;

            await _context.SaveChangesAsync();
            return Ok(existing);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            var investment = await _context.MarketingInvestments.FindAsync(id);
            if (investment == null) return NotFound();

            _context.MarketingInvestments.Remove(investment);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // Summary endpoint for KPIs
        [HttpGet("summary")]
        public async Task<IActionResult> GetSummary([FromQuery] int? year)
        {
            var targetYear = year ?? DateTime.UtcNow.Year;

            var investments = await _context.MarketingInvestments
                .Where(i => i.Year == targetYear)
                .Include(i => i.Channel)
                .ToListAsync();

            var totalInvestment = investments.Sum(i => i.Amount);
            var byMonth = investments
                .GroupBy(i => i.Month)
                .Select(g => new { month = g.Key, total = g.Sum(i => i.Amount) })
                .OrderBy(g => g.month)
                .ToList();

            var byChannel = investments
                .GroupBy(i => i.Channel?.Name ?? "Desconocido")
                .Select(g => new { channel = g.Key, total = g.Sum(i => i.Amount) })
                .OrderByDescending(g => g.total)
                .ToList();

            return Ok(new { totalInvestment, byMonth, byChannel });
        }
    }
}
