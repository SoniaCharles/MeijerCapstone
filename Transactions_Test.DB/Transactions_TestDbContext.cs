using Microsoft.EntityFrameworkCore;

namespace Transactions_Test.DB
{

    public class Transactions_TestDbContext : DbContext
    {

        public Transactions_TestDbContext(DbContextOptions<Transactions_TestDbContext> options) : base(options) { }
        public DbSet<Transaction_Test> Transactions_Test { get; set; }
       

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlServer(
                @"Server=tcp:mperks-simplygive24-server.database.windows.net,1433;Initial Catalog=mperks-simplygive24-database;Persist Security Info=False;User ID=mperks-simplygive24-server-admin;Password=meijercapstone24#;MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30;");
        }
    }
    
}
