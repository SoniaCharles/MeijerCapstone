using Microsoft.EntityFrameworkCore;
using Products.DB;

namespace Cart.DB
{

    public class CartDbContext : DbContext
    {
        public CartDbContext(DbContextOptions<CartDbContext> options) : base(options) { }
        public DbSet<ShoppingCart> Cart {get; set;}

        public DbSet<Product> Products {get; set;}
        
        
    }
}