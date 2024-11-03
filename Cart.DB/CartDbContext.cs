using Microsoft.EntityFrameworkCore;
using Products.DB;
using Transactions_Test.DB;
using UserBadges.DB;
using UserCoupons.DB;
using Customers.DB;

namespace Cart.DB
{

    public class CartDbContext : DbContext
    {
        public DbSet<ShoppingCart> Cart {get; set;}

        public DbSet<Product> Products {get; set;}

        public DbSet<Transaction_Test> Transactions_Test { get; set; }

        public DbSet<badge> UserBadges {get; set;}
        
        public DbSet<UserCoupon> UserCoupons { get; set; }

        public DbSet<Customer> Customers { get; set; }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlServer(
                @"Server=tcp:mperks-simplygive24-server.database.windows.net,1433;Initial Catalog=mperks-simplygive24-database;Persist Security Info=False;User ID=mperks-simplygive24-server-admin;Password=meijercapstone24#;MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30;");
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<ShoppingCart>().HasKey( s => new {s.CustomerID, s.ProductIndex});

        }
    }
}