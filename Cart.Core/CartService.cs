using Cart.DB;
using System.Linq;
using Products.DB;

namespace Cart.Core
{
    public class CartServices : ICartServices
    {
        private CartDbContext _context; 

        // list of items in the cart. 
        public static List<ShoppingCart> cart = [];

        public CartServices(CartDbContext context)
        {
            _context = context;
        }

        public List<ShoppingCart> GetCartItems()
        {
            // Gets the items in the cart. 
            return cart;

        }
        public List<ShoppingCart> AddProducts(ShoppingCart product)
        {
            // Finds the item in the cart. 
            var item = cart.FirstOrDefault(x => x.ProductIndex == product.ProductIndex);

            var db_item = _context.Cart.FirstOrDefault(x => x.ProductIndex == product.ProductIndex && x.BrandID == product.BrandID);
            var occurance = cart.Select(x => x.ProductIndex == product.ProductIndex).ToList();
            // if (CheckProductInDb(product) == true)
            // {
            if (occurance.Count == 0 || item == null)
            {
                //Adding product to the cart
                cart.Add(product);
                _context.Add(product);
                _context.SaveChanges();
            }
            else 
            //Found a trace of the item
            {
                // increase the product quantity. 
                item.ProductQuantity += 1;
                db_item.ProductQuantity += 1;
                _context.Cart.Update(db_item);
                _context.SaveChanges();
            }
            return cart;

            
        }
        public void RevomeProducts(int id)
        {
            // Finds if the item in the cart or not. if yes makes alist with out the product by matching the product index. 
            var item = cart.Where(x => x.ProductIndex != id).ToList();

            var db_item = _context.Cart.FirstOrDefault(x => x.ProductIndex == id);

            if(item != null)
            {
                cart = item;
                _context.Cart.Remove(db_item);
                _context.SaveChanges();
            }
        }

        public void ReduceQuantity(int id)
        {
            var item = cart.FirstOrDefault(y => y.ProductIndex == id);
            var db_item = _context.Cart.FirstOrDefault(x => x.ProductIndex == id);
            if (db_item != null)
            {
                item.ProductQuantity -= 1;
                db_item.ProductQuantity -= 1;
                if (db_item.ProductQuantity <= 0)
                {
                    RevomeProducts(id);
                }
                _context.Cart.Update(db_item);
                _context.SaveChanges();
            }

        }

        public decimal CartValue()
        {
            // Calculates the cart value. Retail price * quantity. 
            decimal price = cart.Sum(x => x.RetailPrice * x.ProductQuantity);
            return price;

        }

        public decimal DonationValue()
        {
            // Calculates the donation value( if 3 brand items then, donation = highest_value + 50% of the others)
            var brands = cart.Select(x => x.BrandID).Distinct().ToList();
            if (brands.Count > 3)
            {
                var Prices_List = cart.OrderBy((x => x.RetailPrice)).ToList();
                decimal high_value = Prices_List.Select(y => y.RetailPrice).ToList().Max();
                var other_value_List = Prices_List.Where(z => z.RetailPrice != high_value).ToList();
                decimal other_donation_value = other_value_List.Sum( p => p.RetailPrice * 0.5M);
                return high_value + other_donation_value;
            }
            else {return 0;}

        }

        public void ClearCart()
        {
            // clears the cart if needed. 
            cart = [];
            var items = _context.Cart.ToList();
            _context.Cart.RemoveRange(items);
            _context.SaveChanges();
        }
        

    }
}
