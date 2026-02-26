using Microsoft.EntityFrameworkCore;
using BackEnd.Models;

namespace BackEnd.Data;

public class DataContext : DbContext
{
    public DataContext(DbContextOptions<DataContext> options) : base(options)
    { }

    public DbSet<Protocol> Protocols { get; set; }
    public DbSet<User> Users { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<Protocol>()
        .HasIndex(p => p.ProtocolNumber)
        .IsUnique();

    modelBuilder.Entity<User>().HasData(
        new User
        {
            Id = 1,
            Username = "test1",
            Password = Helpers.PasswordHasher.HashPassword("test1"),
            Organization = "Tallinna Tehnikaülikool"
        },
        new User
        {
            Id = 2,
            Username = "test2",
            Password = Helpers.PasswordHasher.HashPassword("test2"),
            Organization = "Tallinna Tehnikaülikool"
        },
        new User
        {
            Id = 3,
            Username = "test3",
            Password = Helpers.PasswordHasher.HashPassword("test3"),
            Organization = "Tallinna Tehnikaülikool"
        }
    );
}
}