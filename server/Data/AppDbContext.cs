using Microsoft.EntityFrameworkCore;
using Mizan.Website.Api.Models;

namespace Mizan.Website.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<DemoRequest> DemoRequests => Set<DemoRequest>();
}
