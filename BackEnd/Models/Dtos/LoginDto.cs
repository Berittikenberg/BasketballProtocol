namespace BackEnd.Models.Dtos;

//Hoiab ainult Username ja Password väärtusi, kui klient saadab login‑päringu.
public class LoginDto
{
    public string Username { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}