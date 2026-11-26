using System.ComponentModel.DataAnnotations;

namespace Mizan.Website.Api.Contracts;

public record CreateDemoRequest(
    [property: Required, StringLength(100, MinimumLength = 2)] string FullName,
    [property: StringLength(100)] string? JobTitle,
    [property: Required, EmailAddress, StringLength(200)] string Email,
    [property: Required, StringLength(150, MinimumLength = 2)] string Company,
    [property: StringLength(50)] string? Sector);
