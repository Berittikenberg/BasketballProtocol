namespace BackEnd.Controllers;

// DTOs for API requests
public class ProtocolDto
{
    public string ProtocolNumber { get; set; } = string.Empty;
    public string Date { get; set; } = string.Empty;
    public string Competition { get; set; } = string.Empty;
    public string Time { get; set; } = string.Empty;
    public string HeadReferee { get; set; } = string.Empty;
    public string Venue { get; set; } = string.Empty;
    public List<string> Referees { get; set; } = new();
    public TeamDto TeamA { get; set; } = new();
    public TeamDto TeamB { get; set; } = new();
    // Game results
    public int? TeamAScore { get; set; }
    public int? TeamBScore { get; set; }
    public bool GameFinished { get; set; } = false;
}

