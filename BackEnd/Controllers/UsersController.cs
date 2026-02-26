using BackEnd.Models;
using BackEnd.Models.Dtos;
using BackEnd.Data.Repos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BackEnd.Controllers;

[ApiController]
[Route("api/[controller]")] //API endpoint /api/users/login
public class UsersController(UsersRepo repo) : ControllerBase()
    {
        private readonly UsersRepo repo = repo;

        private int? GetCurrentUserId()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (int.TryParse(userIdClaim, out var userId))
            {
                return userId;
            }

            return null;
        }

        //Võtab vastu login‑päringu. Kutsub UsersRepo.Login. Tagastab JWT tokeni, kui parool klapib.
        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<IActionResult> Login([FromBody] User login)
        {
            var token = await repo.Login(login);

            if (!string.IsNullOrEmpty(token))
            {
                return Ok(new { token });
            }
            else
            {
                return Unauthorized();
            }
        }

        // Tagastab hetkel sisselogitud kasutaja profiili
        [HttpGet("me")]
        [Authorize]
        public async Task<ActionResult<UserProfileDto>> GetCurrentUserProfile()
        {
            var userId = GetCurrentUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var user = await repo.GetUserByIdAsync(userId.Value);

            if (user == null)
            {
                return NotFound();
            }

            var dto = new UserProfileDto
            {
                Id = user.Id,
                Username = user.Username,
                FirstName = user.FirstName ?? string.Empty,
                LastName = user.LastName ?? string.Empty,
                Email = user.Email ?? string.Empty,
                Organization = user.Organization ?? string.Empty
            };

            return Ok(dto);
        }

        // Uuendab hetkel sisseloginud kasutaja profiili andmeid
        [HttpPut("me")]
        [Authorize]
        public async Task<ActionResult<UserProfileDto>> UpdateCurrentUserProfile([FromBody] UserProfileDto profile)
        {
            var userId = GetCurrentUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            if (profile.Id != 0 && profile.Id != userId.Value)
            {
                return Forbid();
            }

            var updatedUser = await repo.UpdateUserProfileAsync(userId.Value, profile);

            if (updatedUser == null)
            {
                return NotFound();
            }

            var dto = new UserProfileDto
            {
                Id = updatedUser.Id,
                Username = updatedUser.Username,
                FirstName = updatedUser.FirstName ?? string.Empty,
                LastName = updatedUser.LastName ?? string.Empty,
                Email = updatedUser.Email ?? string.Empty,
                Organization = updatedUser.Organization ?? string.Empty
            };

            return Ok(dto);
        }
    }