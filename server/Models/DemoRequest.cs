using System.ComponentModel.DataAnnotations;

namespace Mizan.Website.Api.Models;

// Column lengths match the limits checked in Contracts/CreateDemoRequest.cs.
public class DemoRequest
{
    public int Id { get; set; }

    [MaxLength(100)]
    public required string FullName { get; set; }

    [MaxLength(100)]
    public string? JobTitle { get; set; }

    [MaxLength(200)]
    public required string Email { get; set; }

    [MaxLength(150)]
    public required string Company { get; set; }

    [MaxLength(50)]
    public string? Sector { get; set; }

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}
