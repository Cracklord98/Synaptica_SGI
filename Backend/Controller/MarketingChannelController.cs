using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ExtraHours.API.Data;
using ExtraHours.API.Model;

namespace ExtraHours.API.Controller
{
    [Route("api/marketing/channels")]
    [ApiController]
    public class MarketingChannelController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MarketingChannelController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var channels = await _context.marketingChannels
                .OrderBy(c => c.Name)
                .ToListAsync();
            return Ok(channels);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var channel = await _context.marketingChannels.FindAsync(id);
            if (channel == null) return NotFound();
            return Ok(channel);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] MarketingChannel channel)
        {
            channel.CreatedAt = DateTime.UtcNow;
            _context.marketingChannels.Add(channel);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = channel.Id }, channel);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(long id, [FromBody] MarketingChannel channel)
        {
            var existing = await _context.marketingChannels.FindAsync(id);
            if (existing == null) return NotFound();

            existing.Name = channel.Name;
            existing.Color = channel.Color;
            existing.LeadsGenerated = channel.LeadsGenerated;
            existing.ConversionRate = channel.ConversionRate;
            existing.Investment = channel.Investment;
            existing.IsActive = channel.IsActive;

            await _context.SaveChangesAsync();
            return Ok(existing);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            var channel = await _context.marketingChannels.FindAsync(id);
            if (channel == null) return NotFound();

            _context.marketingChannels.Remove(channel);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
