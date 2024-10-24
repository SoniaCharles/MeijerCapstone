using Microsoft.EntityFrameworkCore;

namespace Stores.DB
{
    public class StoresDbContext : DbContext
    {
        
        public DbSet<Store> Stores { get; set; }

      
        public StoresDbContext(DbContextOptions<StoresDbContext> options) : base(options)
        {
        }

       
        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlServer(
                @"Server=tcp:mperks-simplygive24-server.database.windows.net,1433;Initial Catalog=mperks-simplygive24-database;Persist Security Info=False;User ID=mperks-simplygive24-server-admin;Password=meijercapstone24#;MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30;");
        }
    }
}
