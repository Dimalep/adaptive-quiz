using domains.domains;
using Microsoft.EntityFrameworkCore;

namespace domains;

public class DatabaseContext : DbContext
{
    public DatabaseContext(DbContextOptions<DatabaseContext> options) 
        : base(options) {}

    public DbSet<Quiz> Quizzes { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.HasDefaultSchema("app");

        modelBuilder.Entity<Quiz>()
            .Property(q => q.Questions)
            .HasColumnType("jsonb");

        base.OnModelCreating(modelBuilder);
    }
}
