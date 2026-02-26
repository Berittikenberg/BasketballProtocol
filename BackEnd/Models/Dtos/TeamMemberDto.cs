namespace BackEnd.Controllers;

public class TeamMemberDto
{
    public string Name { get; set; } = string.Empty;
    public string JerseyNumber { get; set; } = string.Empty;
    public bool InGame { get; set; }

    // Punktide ajalugu (salvestame ajatempli ja lisatud punktide arvu)
    public List<PointHistoryDto> PointsHistory { get; set; } = new();

    // Vigade ajalugu (ajatempli ja tüübi info)
    public List<ErrorLogDto> Errors { get; set; } = new();
}

public class PointHistoryDto
{
    public long Time { get; set; }
    public int Amount { get; set; }
}

public class ErrorLogDto
{
    public long Time { get; set; }
    public string? Type { get; set; }
    public int? FreeThrows { get; set; }
}

