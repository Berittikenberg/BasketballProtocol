using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BackEnd.Data;
using BackEnd.Models;
using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace BackEnd.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ProtocolsController : ControllerBase
{
    private readonly DataContext _context;

    public ProtocolsController(DataContext context)
    {
        _context = context;
    }

    private int? GetCurrentUserId()
    {
        var idClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        return int.TryParse(idClaim, out var id) ? id : null;
    }

    // GET: api/protocols
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Protocol>>> GetProtocols()
    {
        var userId = GetCurrentUserId();
        if (userId == null)
        {
            return Unauthorized();
        }

        return await _context.Protocols
            .Where(p => p.UserId == userId)
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();
    }

    // GET: api/protocols/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Protocol>> GetProtocol(int id)
    {
        var protocol = await _context.Protocols.FindAsync(id);

        if (protocol == null)
        {
            return NotFound();
        }

        var userId = GetCurrentUserId();
        if (userId == null || protocol.UserId != userId.Value)
        {
            return Forbid();
        }

        return protocol;
    }

    // POST: api/protocols
    [HttpPost]
    public async Task<ActionResult<Protocol>> CreateProtocol([FromBody] ProtocolDto dto)
    {
        var existingProtocol = await _context.Protocols
            .FirstOrDefaultAsync(p => p.ProtocolNumber == dto.ProtocolNumber);

        if (existingProtocol != null)
        {
            return BadRequest(new { error = $"Protokoll numbriga '{dto.ProtocolNumber}' on juba olemas." });
        }

        var userId = GetCurrentUserId();
        if (userId == null)
        {
            return Unauthorized();
        }

        var protocol = new Protocol
        {
            ProtocolNumber = dto.ProtocolNumber,
            Date = dto.Date,
            Competition = dto.Competition,
            Time = dto.Time,
            HeadReferee = dto.HeadReferee,
            Venue = dto.Venue,
            Referees = JsonSerializer.Serialize(dto.Referees),
            TeamAName = dto.TeamA.Name,
            TeamACoach = dto.TeamA.Coach,
            TeamAMembers = JsonSerializer.Serialize(dto.TeamA.Members),
            TeamBName = dto.TeamB.Name,
            TeamBCoach = dto.TeamB.Coach,
            TeamBMembers = JsonSerializer.Serialize(dto.TeamB.Members),
            TeamAScore = dto.TeamAScore,
            TeamBScore = dto.TeamBScore,
            GameFinished = dto.GameFinished,
            CreatedAt = DateTime.UtcNow,
            UserId = userId.Value
        };

        _context.Protocols.Add(protocol);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetProtocol), new { id = protocol.Id }, protocol);
    }

    // PUT: api/protocols/5
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProtocol(int id, [FromBody] ProtocolDto dto)
    {
        var protocol = await _context.Protocols.FindAsync(id);
        if (protocol == null)
        {
            return NotFound();
        }

        var userId = GetCurrentUserId();
        if (userId == null || protocol.UserId != userId.Value)
        {
            return Forbid();
        }

        if (protocol.ProtocolNumber != dto.ProtocolNumber)
        {
            var existingProtocol = await _context.Protocols
                .FirstOrDefaultAsync(p => p.ProtocolNumber == dto.ProtocolNumber && p.Id != id);

            if (existingProtocol != null)
            {
                return BadRequest(new { error = $"Protokoll numbriga '{dto.ProtocolNumber}' on juba olemas." });
            }
        }

        protocol.ProtocolNumber = dto.ProtocolNumber;
        protocol.Date = dto.Date;
        protocol.Competition = dto.Competition;
        protocol.Time = dto.Time;
        protocol.HeadReferee = dto.HeadReferee;
        protocol.Venue = dto.Venue;
        protocol.Referees = JsonSerializer.Serialize(dto.Referees);
        protocol.TeamAName = dto.TeamA.Name;
        protocol.TeamACoach = dto.TeamA.Coach;
        protocol.TeamAMembers = JsonSerializer.Serialize(dto.TeamA.Members);
        protocol.TeamBName = dto.TeamB.Name;
        protocol.TeamBCoach = dto.TeamB.Coach;
        protocol.TeamBMembers = JsonSerializer.Serialize(dto.TeamB.Members);
        protocol.TeamAScore = dto.TeamAScore;
        protocol.TeamBScore = dto.TeamBScore;
        protocol.GameFinished = dto.GameFinished;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: api/protocols/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProtocol(int id)
    {
        var protocol = await _context.Protocols.FindAsync(id);
        if (protocol == null)
        {
            return NotFound();
        }

        var userId = GetCurrentUserId();
        if (userId == null || protocol.UserId != userId.Value)
        {
            return Forbid();
        }

        _context.Protocols.Remove(protocol);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}

