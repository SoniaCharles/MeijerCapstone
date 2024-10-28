using Cart.DB;
using System.Linq;
using Products.DB;
using Transactions_Test.DB;
using UserBadges.DB;
using Microsoft.EntityFrameworkCore;

namespace Cart.Core
{
    public class CartServices : ICartServices
    {
        private CartDbContext _context; 

        private ProductDbContext _product_context;

        private Transactions_TestDbContext _transactions_context;

        private UserBadgesDbContext _badge_context;

        // list of items in the cart. 
        public static List<ShoppingCart> cart = [];


        public CartServices(CartDbContext context, ProductDbContext product_context, Transactions_TestDbContext transactions_context, UserBadgesDbContext badge_context)
        {
            _context = context;
            _product_context = product_context;
            _transactions_context = transactions_context;
            _badge_context = badge_context;
        }

        public List<ShoppingCart> GetCartItems(int userID)
        {
            return _context.Cart.Where(x => x.CustomerID == userID).ToList();;
        }

        //changed it to interact with the products database. 
        public List<ShoppingCart> AddProducts(int id, int userID)
        {
            // Finds the shopping cart item in the products database by matchignit with the product index. 
            var product = _product_context.Products.AsNoTracking().FirstOrDefault(x => x.Product_Index == id);
            
            // if the product in database 
            if (product != null)
            {
                // Finds the item in the cart. 
                var item = cart.FirstOrDefault(x => x.CustomerID == userID && x.ProductIndex == product.Product_Index );
                var db_item = _context.Cart.FirstOrDefault(x => x.CustomerID == userID && x.ProductIndex == product.Product_Index );
                // No trace of the item in the list then add the product to cart.
                if ( item == null || db_item == null)
                {
                    // Addgng new shoppign cart item to the cart. 
                    var cartItem = new ShoppingCart
                    {
                        CustomerID = (byte)userID,
                        ProductIndex = product.Product_Index,
                        BrandID = product.BrandID,
                        Brand = product.Brand,
                        ProductName = product.Item,
                        RetailPrice = product.Retail_Price,
                        ProductQuantity = 1,
                        Image_URL = product.Img_URL,
                    };
                    //Adding product to the cart and Cart database. 
                    cart.Add(cartItem);
                    _context.Add(cartItem);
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
        public List<ShoppingCart> RevomeProducts(int id, int userID)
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

            return GetCartItems(userID);
        }

        public List<ShoppingCart> ReduceQuantity(int id, int userID)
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

            return GetCartItems(userID);

        }

        public List<ShoppingCart> IncreaseQuantity(int id, int userID)
        {
            var item = cart.FirstOrDefault(y =>  y.CustomerID == userID && y.ProductIndex == id);
            if (item != null)
            {
                item.ProductQuantity += 1;
                _context.Cart.Update(item);
                _context.SaveChanges();
            }

            return GetCartItems(userID);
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
            List<string> badges1 = TireOneBadges(userID);
            List<string> badges2 = TireTwoBadges(userID);
            List<string> badges3 = TireThreeBadges(userID);



            int mPerks = price * 10;
            if (badges1.Count > 0)
            {
                mPerks += 150 * badges1.Count;
            }
            if (badges2.Count > 0)
            {
                mPerks += 300 * badges2.Count;
            }
            if (badges3.Count > 0)
            {
                mPerks += 500 * badges3.Count;
            }
            return mPerks;
        }

        public void NewBadge (int userID, string badgeName,  int teir)
        {
            var item = _badge_context.UserBadges.FirstOrDefault(x => x.userID == userID && x.Badges == badgeName );
            if (item == null)
            {
                var badge = new badge
                {
                    index = _badge_context.UserBadges.Count() + 1,
                    userID = (byte)userID,
                    Badges = badgeName,
                    Teir = teir
                };
                _badge_context.Add(badge);
                _badge_context.SaveChanges();
            }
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
            


            var transaction_check = _transactions_context.Transactions_Test.Count(x => x.CustomerID == userID);
            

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
            
            // Firts purchase
            if (transaction_check == 0)
            {
                badges_triggered.Add("First timer");  
            }
            
            // second purchase 
            if (transaction_check == 1)
            {
                badges_triggered.Add("Welcome Back");
            }
            return badges_triggered;
            
        }

        public List<string> TireTwoBadges(int userID)
        {
            List<string> badges_triggered = [];
            int Frederiks = cart.Count(x =>  x.CustomerID == userID && x.BrandID == 1);
            bool Frederiks_product_qunatity = cart.Any(x => x.CustomerID == userID && x.BrandID == 1 && x.ProductQuantity >= 10 );

            int Fresh = cart.Count(x =>x.CustomerID == userID &&  x.BrandID == 2);
            bool Fresh_product_quantity = cart.Any(x => x.CustomerID == userID && x.BrandID == 2 && x.ProductQuantity >= 10);

            int Purple_Cow = cart.Count(x => x.CustomerID == userID && x.BrandID == 4);
            bool Purple_cow_product_quantity = cart.Any(x => x.CustomerID == userID && x.BrandID == 4 && x.ProductQuantity >= 10);

            int True_Goodness = cart.Count(x => x.CustomerID == userID && x.BrandID == 5);
            bool True_Goodness_product_quantity = cart.Any(x => x.CustomerID == userID && x.BrandID == 5 && x.ProductQuantity >= 10);
            
            string badge = "";            

            // $1000 dollars spent DONE
            if (CartValue(userID) >= 1000)
            {
                badges_triggered.Add("Millennium");   
            }
            //  10 Frederik’s products purchased DONE
            if (Frederiks >= 10 || Frederiks_product_qunatity)
            {
                badges_triggered.Add("Frederiks Master");   
            }
            // 10 Fresh products purchased DONE
            if (Fresh >= 10 || Fresh_product_quantity)
            {
                badges_triggered.Add("Fresh Master");   
            }
            // 10 purple cow products purchases DONE
            if (Purple_Cow >= 10 || Purple_cow_product_quantity)
            {
                badges_triggered.Add("Purple Cow Master");   
            }
            // 10 True Goodness products purchased DONE
            if (True_Goodness >= 10 || True_Goodness_product_quantity)
            {
                badges_triggered.Add("True Goodness Master");   
            }
            // $100 in donations DONE
            if (DonationValue(userID) >= 100)
            {
                badges_triggered.Add("Donation Master");   
            }

            return badges_triggered;
            
        }

         public List<string> TireThreeBadges(int userID)
        {
            List<string> badges_triggered = [];
            int Frederiks = cart.Count(x =>  x.CustomerID == userID && x.BrandID == 1);
            bool Frederiks_product_qunatity = cart.Any(x => x.CustomerID == userID && x.BrandID == 1 && x.ProductQuantity >= 20 );

            int Fresh = cart.Count(x =>x.CustomerID == userID &&  x.BrandID == 2);
            bool Fresh_product_quantity = cart.Any(x => x.CustomerID == userID && x.BrandID == 2 && x.ProductQuantity >= 20);

            int Purple_Cow = cart.Count(x => x.CustomerID == userID && x.BrandID == 4);
            bool Purple_cow_product_quantity = cart.Any(x => x.CustomerID == userID && x.BrandID == 4 && x.ProductQuantity >= 20);

            int True_Goodness = cart.Count(x => x.CustomerID == userID && x.BrandID == 5);
            bool True_Goodness_product_quantity = cart.Any(x => x.CustomerID == userID && x.BrandID == 5 && x.ProductQuantity >= 20);
            
            string badge = "";            

            // $5000 spent DONE
            if (CartValue(userID) >= 1000)
            {
                badges_triggered.Add("Eon");   
            }
            //  20 Frederik’s products purchased DONE
            if (Frederiks >= 10 || Frederiks_product_qunatity)
            {
                badges_triggered.Add("Frederiks Legend");   
            }
            // 20 Fresh products purchased DONE
            if (Fresh >= 10 || Fresh_product_quantity)
            {
                badges_triggered.Add("Fresh Legend");   
            }
            // 20 purple cow products purchases DONE
            if (Purple_Cow >= 10 || Purple_cow_product_quantity)
            {
                badges_triggered.Add("Purple Cow Legend");   
            }
            // 20 True Goodness products purchased DONE
            if (True_Goodness >= 10 || True_Goodness_product_quantity)
            {
                badges_triggered.Add("True Goodness Legend");   
            }
            // $500 in donations DONE
            if (DonationValue(userID) >= 500)
            {
                badges_triggered.Add("Donation Legend");   
            }

            return badges_triggered;
            
        }


        public List<string> Coupons(int userID)
        {
            List<string> coupons = [];

            var transaction_check = _transactions_context.Transactions_Test.Where(x => x.CustomerID == userID).Sum(x => x.mPerks_points);

            var level = "";
            if (transaction_check <= 25000)
            {
                level = "Bronze";
            }
            if (transaction_check >= 25001 && transaction_check <= 60000)
            {
                level = "Silver";
            }

            if (transaction_check >= 60001 && transaction_check <= 100000)
            {
                level = "Gold";
            }

            if (transaction_check > 100000)
            {
                level = "Platinum";
            }


            if (level == "Bronze")
            {
                var pc = cart.FirstOrDefault(x =>  x.CustomerID == userID && x.BrandID == 4);
                // var fd = cart.FirstOrDefault(x =>  x.CustomerID == userID && x.BrandID == 1 && x.ProductCategory == "Bakery");

                if (pc != null)
                {
                    coupons.Add("50% Off One Purple Cow item ");
                }
                // if (fd != null)
                // {
                //     coupons.Add("Buy 1, Get 1 50% on Any Frederik’s Bakery Item");
                // }
                else
                {
                    coupons =[];
                }
            }
           
            return coupons;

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
