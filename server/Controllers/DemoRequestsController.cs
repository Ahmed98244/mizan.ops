using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Mizan.Website.Api.Contracts;
using Mizan.Website.Api.Data;
using Mizan.Website.Api.Models;

namespace Mizan.Website.Api.Controllers;

[ApiController]
[Route("api/demo-requests")]
public class DemoRequestsController(AppDbContext db, ILogger<DemoRequestsController> logger) : ControllerBase
{
    [HttpPost]
    [EnableRateLimiting("forms")]
    public async Task<IActionResult> Create(CreateDemoRequest body, CancellationToken ct)
    {
        var entity = new DemoRequest
        {
            FullName = body.FullName.Trim(),
            JobTitle = body.JobTitle?.Trim(),
            Email = body.Email.Trim().ToLowerInvariant(),
            Company = body.Company.Trim(),
            Sector = body.Sector?.Trim(),
        };

        db.DemoRequests.Add(entity);
        await db.SaveChangesAsync(ct);

        logger.LogInformation("Demo request {Id} received from {Company}", entity.Id, entity.Company);
        return StatusCode(StatusCodes.Status201Created, new { entity.Id });
    }
}
