using BackEnd.Models;
using BackEnd.Models.Dtos;
using Microsoft.EntityFrameworkCore;
using System.IdentityModel.Tokens.Jwt;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using BackEnd.Helpers;
using System.Security.Claims;

namespace BackEnd.Data.Repos;

//Vastutab kasutajate autentimise loogika eest.
public class UsersRepo
{
    private readonly DataContext _context;
    private IConfiguration _config;


    public UsersRepo(IConfiguration config, DataContext context)
    {
        _config = config;
        _context = context;
    }

    public async Task<string> Login(User login)
    {
        //Otsib kasutaja andmebaasist.
        var dbUser = await _context.Users!
            .FirstOrDefaultAsync(user => user.Username == login.Username);

        //Kontrollib parooli (hashimisega).
        if (dbUser == null || dbUser.Password != PasswordHasher.HashPassword(login.Password))
        {
            return string.Empty;
        }

        //Genereerib JWT tokeni.
        return GenerateJSONWebToken(dbUser);
    }

    public async Task<User?> GetUserByIdAsync(int id)
    {
        return await _context.Users!
            .FirstOrDefaultAsync(user => user.Id == id);
    }

    public async Task<User?> UpdateUserProfileAsync(int id, UserProfileDto profile)
    {
        var user = await _context.Users!
            .FirstOrDefaultAsync(u => u.Id == id);

        if (user == null)
        {
            return null;
        }

        user.FirstName = profile.FirstName;
        user.LastName = profile.LastName;
        user.Email = profile.Email;
        user.Organization = profile.Organization;

        await _context.SaveChangesAsync();

        return user;
    }

    private string GenerateJSONWebToken(User user)
    {
        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString())
        };

        var token = new JwtSecurityToken(
            _config["Jwt:Issuer"],
            _config["Jwt:Issuer"],
            claims,
            expires: DateTime.Now.AddMinutes(60),
            signingCredentials: credentials);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
