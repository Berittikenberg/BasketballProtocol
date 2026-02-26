namespace BackEnd.Controllers;

public class TeamDto
{
    public string Name { get; set; } = string.Empty;
    public string Coach { get; set; } = string.Empty;
    public List<TeamMemberDto> Members { get; set; } = new();
}

