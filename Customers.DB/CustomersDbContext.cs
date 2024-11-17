using Microsoft.EntityFrameworkCore;

namespace Customers.DB
{
    public class CustomersDbContext : DbContext
    {
        // DbSet to manage customer entities
        public DbSet<Customer> Customers { get; set; }

        // Constructor to pass options to the base DbContext class
        public CustomersDbContext(DbContextOptions<CustomersDbContext> options) : base(options)
        {
        }

        // Optional: Configuring the database connection string
protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
{
    optionsBuilder.UseSqlServer(
        @"Server=tcp:mperks-simplygive24-server.database.windows.net,1433;Initial Catalog=mperks-simplygive24-database;Persist Security Info=False;User ID=mperks-simplygive24-server-admin;Password=meijercapstone24#;MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30;",
        b => b.MigrationsAssembly("Meijer_MSU.WebApi")); // Specify the migrations assembly
}

    }
}
