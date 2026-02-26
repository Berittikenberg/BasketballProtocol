using System.ComponentModel.DataAnnotations;

namespace BackEnd.Models;

public class Protocol
{
    [Key]
    public int Id { get; set; }
    
    [Required]
    public string ProtocolNumber { get; set; } = string.Empty;
    
    [Required]
    public string Date { get; set; } = string.Empty;
    
    [Required]
    public string Competition { get; set; } = string.Empty;
    
    [Required]
    public string Time { get; set; } = string.Empty;
    
    [Required]
    public string HeadReferee { get; set; } = string.Empty;
    
    [Required]
    public string Venue { get; set; } = string.Empty;
    
    public string Referees { get; set; } = string.Empty; // JSON array as string
    
    // Team A
    [Required]
    public string TeamAName { get; set; } = string.Empty;
    
    [Required]
    public string TeamACoach { get; set; } = string.Empty;
    
    public string TeamAMembers { get; set; } = string.Empty; // JSON array as string
    
    // Team B
    [Required]
    public string TeamBName { get; set; } = string.Empty;
    
    [Required]
    public string TeamBCoach { get; set; } = string.Empty;
    
    public string TeamBMembers { get; set; } = string.Empty; // JSON array as string
    
    // Game results
    public int? TeamAScore { get; set; }
    public int? TeamBScore { get; set; }
    public bool GameFinished { get; set; } = false;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Seos kasutajaga, kellele protokoll kuulub
    public int UserId { get; set; }
    public User? User { get; set; }
}

