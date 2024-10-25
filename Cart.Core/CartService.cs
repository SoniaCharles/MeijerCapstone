using Cart.DB;
using System.Linq;
using Products.DB;
using Microsoft.EntityFrameworkCore;

namespace Cart.Core
{
    public class CartServices : ICartServices
    {
        private CartDbContext _context; 

        private ProductDbContext _product_context;

        // list of items in the cart. 
        public static List<ShoppingCart> cart = [];


        public CartServices(CartDbContext context, ProductDbContext product_context)
        {
            _context = context;
            _product_context = product_context;
        }

        public List<ShoppingCart> GetCartItems(int userID)
        {
            var items =  _context.Cart.Where(x => x.CustomerID == userID).ToList();
            return items;
        }

        //changed it to interact with the products database. 
        public List<ShoppingCart> AddProducts(int id, int userID)
        {
            // Finds the shopping cart item in the products database by matchignit with the product index. 
            var product = _product_context.Products.FirstOrDefault(x => x.Product_Index == id);
            
            // if the product in database 
            if (product != null)
            {
                // Finds the item in the cart. 
                var item = cart.FirstOrDefault(x => x.CustomerID == userID && x.ProductIndex == product.Product_Index);
                var db_item = _context.Cart.FirstOrDefault(x => x.CustomerID == userID && x.ProductIndex == product.Product_Index);
                var occurance = cart.Select(x => x.CustomerID == userID && x.ProductIndex == id).ToList();
                // No trace of the item in the list then add the product to cart.
                if (occurance.Count == 0 || item == null || db_item == null)
                {
                    // Addgng new shoppign cart item to the cart. 
                    var cartItem = new ShoppingCart
                    {
                        CustomerID = userID,
                        ProductIndex = product.Product_Index,
                        BrandID = product.BrandID,
                        Brand = product.Brand,
                        ProductName = product.Item,
                        RetailPrice = product.Retail_Price,
                        ProductQuantity = 1,
                        Image_URL = product.Img_URL
                    };
                    //Adding product to the cart and Cart database. 
                    cart.Add(cartItem);
                    _context.Cart.Add(cartItem);
                }
                else
                //Found a trace of the item
                {
                    // increase the product quantity
                    item.ProductQuantity += 1;
                    db_item.ProductQuantity += 1;
                    _context.Cart.Update(db_item);
                }
                _context.SaveChanges();
            }
            return GetCartItems(userID);

            
        }
        public void RevomeProducts(int id, int userID)
        {
            // Finds if the item in the cart or not. if yes makes alist with out the product by matching the product index. 
            var item = cart.Where(x => x.CustomerID == userID && x.ProductIndex != id).ToList();

            var db_item = _context.Cart.FirstOrDefault(x => x.CustomerID == userID && x.ProductIndex == id);

            if(item != null)
            {
                cart = item;
                _context.Cart.Remove(db_item);
                _context.SaveChanges();
            }
        }

        public void ReduceQuantity(int id, int userID)
        {
            var item = cart.FirstOrDefault(y => y.CustomerID == userID && y.ProductIndex == id);
            var db_item = _context.Cart.FirstOrDefault(x => x.CustomerID == userID && x.ProductIndex == id);
            if (db_item != null)
            {
                item.ProductQuantity -= 1;
                db_item.ProductQuantity -= 1;
                _context.Cart.Update(db_item);
                _context.SaveChanges();
                if (db_item.ProductQuantity <= 0 && item.ProductQuantity <= 0)
                {
                    _context.Cart.Remove(db_item);
                    _context.SaveChanges();
                    cart.Remove(item);
                }    
            }

        }

        public void IncreaseQuantity(int id, int userID)
        {
            var item = cart.FirstOrDefault(y =>  y.CustomerID == userID && y.ProductIndex == id);
            if (item != null)
            {
                item.ProductQuantity += 1;
                _context.Cart.Update(item);
                _context.SaveChanges();
            }
        }


        public decimal CartValue(int userID)
        {
            // Calculates the cart value. Retail price * quantity. 
            var items = cart.Where(x => x.CustomerID == userID).ToList();
            decimal price = items.Sum(x => x.RetailPrice * x.ProductQuantity);
            return Math.Round(price,2);

        }
        public decimal DonationValue(int userID)
        {
            // Calculates the donation value( if 3 brand items then, donation = highest_value + 50% of the others)
            var items = cart.Where(x => x.CustomerID == userID).ToList();
            var brands = items.Select(x => x.BrandID).Distinct().ToList();
            if (brands.Count >= 3)
            {
                var Prices_List = items.OrderBy((x => x.RetailPrice)).ToList();
                decimal high_value = Prices_List.Select(y => y.RetailPrice).ToList().Max();
                var other_value_List = Prices_List.Where(z => z.RetailPrice != high_value).ToList();
                decimal other_donation_value = other_value_List.Sum( p => p.RetailPrice * 0.5M);
                return Math.Round(high_value + other_donation_value,2);
            }
            else {return 0;}

        }

        public void ClearCart(int userID)
        {
            // clears the cart if needed. 
            cart = [];
            var items = _context.Cart.Where(x => x.CustomerID == userID).ToList();
            _context.Cart.RemoveRange(items);
            _context.SaveChanges();
        }

        public int ProductsQuantity(int userID)
        {
            var items = cart.Where(x => x.CustomerID == userID).ToList();
            int product_quantity = items.Sum(x => x.ProductQuantity);
            return product_quantity;
        }
        
        public int mPerksPoints(int userID)
        {
            int price = (int)Math.Floor(CartValue(userID));
            List<string> badges = TireOneBadges(userID);
            int mPerks = price * 10;
            if (badges.Count > 0)
            {
                mPerks += 150 * badges.Count;
            }
            return mPerks;
        }

        public List<string> TireOneBadges(int userID)
        {
            List<string> badges_triggered = [];
            int Frederiks = cart.Count(x =>  x.CustomerID == userID && x.BrandID == 1);
            bool Frederiks_product_qunatity = cart.Any(x => x.CustomerID == userID && x.BrandID == 1 && x.ProductQuantity >= 5 );
            int Fresh = cart.Count(x =>x.CustomerID == userID &&  x.BrandID == 2);
            bool Fresh_product_quantity = cart.Any(x => x.CustomerID == userID && x.BrandID == 2 && x.ProductQuantity >= 5);
            int Purple_Cow = cart.Count(x => x.CustomerID == userID && x.BrandID == 4);
            bool Purple_cow_product_quantity = cart.Any(x => x.CustomerID == userID && x.BrandID == 4 && x.ProductQuantity >= 5);
            int True_Goodness = cart.Count(x => x.CustomerID == userID && x.BrandID == 5);
            bool True_Goodness_product_quantity = cart.Any(x => x.CustomerID == userID && x.BrandID == 5 && x.ProductQuantity >= 5);
            string badge = "";

            // $100 dollars spent DONE
            if (CartValue(userID) >= 100)
            {
                badges_triggered.Add("Century");   
            }
            //  5 Frederik’s products purchased DONE
            if (Frederiks >= 5 || Frederiks_product_qunatity)
            {
                badges_triggered.Add("Frederiks Champion");   
            }
            // 5 Fresh products purchased DONE
            if (Fresh >= 5 || Fresh_product_quantity)
            {
                badges_triggered.Add("Fresh Champion");   
            }
            // 5 purple cow products purchases DONE
            if (Purple_Cow >= 5 || Purple_cow_product_quantity)
            {
                badges_triggered.Add("Purple Cow Champion");   
            }
            // 5 True Goodness products purchased DONE
            if (True_Goodness >= 5 || True_Goodness_product_quantity)
            {
                badges_triggered.Add("True Goodness Champion");   
            }
            // $50 in donations DONE
            if (DonationValue(userID) >= 50)
            {
                badges_triggered.Add("Donation Champion");   
            }
            return badges_triggered;
            
        }

        public decimal SubTotal( int userID)
        {
            decimal total = 0.00M;
            if (CartValue(userID) > 0)
            {
                total += CartValue(userID) + 1.60M;
            }
            return total;

        }

        public decimal EstimatedTotal(int userID)
        {
            decimal total = 0.00M;
            if (CartValue(userID) > 0)
            {
                total += SubTotal(userID);
            }
            return total;

        }

    }
}
