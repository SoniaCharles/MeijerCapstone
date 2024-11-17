using Cart.DB;
using System.Linq;
using Products.DB;
using Transactions_Test.DB;
using UserBadges.DB;
using UserCoupons.DB;
using Customers.DB;
using Microsoft.EntityFrameworkCore;

namespace Cart.Core
{
    public class CartServices : ICartServices
    {
        private CartDbContext _context; 

        private ProductDbContext _product_context;

        private Transactions_TestDbContext _transactions_context;

        private UserBadgesDbContext _badge_context;

        private UserCouponsDbContext _coupon_context;

        private CustomersDbContext _customer_context;

        // private readonly ICouponServices _couponServices ;




        public CartServices(
            CartDbContext context, 
            ProductDbContext product_context, 
            Transactions_TestDbContext transactions_context, 
            UserBadgesDbContext badge_context, 
            UserCouponsDbContext coupon_context, 
            CustomersDbContext customer_context)
            // ICouponServices _couponServices)
        {
            _context = context;
            _product_context = product_context;
            _transactions_context = transactions_context;
            _badge_context = badge_context;
            _coupon_context = coupon_context;
            _customer_context = customer_context;
            // _couponServices = couponServices;
        }

        public List<ShoppingCart> GetCartItems(int userID)
        {
            // gets the cart items of a certain user. 
            var items = _context.Cart.Where(x => x.CustomerID == userID).ToList();
            return items;
        }

        //changed it to interact with the products database. 
        public List<ShoppingCart> AddProducts(int id, int userID)
        {
            // Finds the shopping cart item in the products database by matchignit with the product index. 
            var product = _product_context.Products.AsNoTracking().FirstOrDefault(x => x.Product_Index == id);
            
            // if the product in database 
            if (product != null)
            {
                // Find a instance of a product in the cart.  
                var db_item = _context.Cart.FirstOrDefault(x => x.CustomerID == userID && x.ProductIndex == product.Product_Index );
                if ( db_item == null)
                {
                    // if instance not found add the product as a new product to the cart. 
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
                        ProductCategory = product.Product_Category

                    };
                    
                    _context.Add(cartItem);
                }
                else
                {
                    // If instance found then increase the quantity
                    db_item.ProductQuantity += 1;
                    _context.Cart.Update(db_item);
                }
                // save the changes to the database. 
                _context.SaveChanges();
            }
            return GetCartItems(userID);

            
        }
        public List<ShoppingCart> RevomeProducts(int id, int userID)
        {
            // Find the product to remove and remove the product from the cart. 
            var db_item = _context.Cart.FirstOrDefault(x => x.CustomerID == userID && x.ProductIndex == id);

            if(db_item != null)
            {
                _context.Cart.Remove(db_item);
                _context.SaveChanges();
            }

            return GetCartItems(userID);
        }

        public List<ShoppingCart> ReduceQuantity(int id, int userID)
        {
            // Find the product in the cart and decrease the qunatity and save teh changes to the database. 
            var db_item = _context.Cart.FirstOrDefault(x => x.CustomerID == userID && x.ProductIndex == id);
            if (db_item != null)
            {
                db_item.ProductQuantity -= 1;
                _context.Cart.Update(db_item);
                _context.SaveChanges();
                if (db_item.ProductQuantity <= 0)
                {
                    _context.Cart.Remove(db_item);
                    _context.SaveChanges();
                }    
            }

            return GetCartItems(userID);

        }

        public List<ShoppingCart> IncreaseQuantity(int id, int userID)
        {
            // Find the product in the cart and increase the qunatity and save teh changes to the database. 
            var item = _context.Cart.FirstOrDefault(y =>  y.CustomerID == userID && y.ProductIndex == id);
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
            var items = _context.Cart.Where(x => x.CustomerID == userID).ToList();
            decimal price = items.Sum(x => x.RetailPrice * (x.ProductQuantity ?? 0));
            return Math.Round(price,2);

            

        }
        public decimal DonationValue(int userID)
        {
            // Calculates the donation value( if 3 brand items then, donation = highest_value + 50% of the others)
            var items = _context.Cart.Where(x => x.CustomerID == userID).ToList();
            if (items.Count > 2)
            {
                // highest value in the list of cart items. (item retail price)
                var high_value_item = items.OrderByDescending(x => x.RetailPrice).FirstOrDefault();

                decimal high_value = high_value_item.RetailPrice * (high_value_item.ProductQuantity ?? 0);

                // List of other items except the highest valued item in the cart.
                var other_value_List = items.Where(z => z.ProductIndex != high_value_item.ProductIndex).ToList();

                // the total of rest of teh cart items times 50%.
                decimal other_donation_value = other_value_List.Sum( p => p.RetailPrice * (p.ProductQuantity ?? 0)) *  0.5M;

                // Donation = highest value in the cart + 50% of the rest of the items. 
                return (high_value + other_donation_value);
            }
            else {return 0;}

        }

        public void ClearCart(int userID)
        {
            // Removes all the products of a user from the cart database.
            var items = _context.Cart.Where(x => x.CustomerID == userID).ToList();
            _context.Cart.RemoveRange(items);
            _context.SaveChanges();
        }

        public int ProductsQuantity(int userID)
        {
            // Returns the quanity of the cart including product qunatity. 
            var items = _context.Cart.Where(x => x.CustomerID == userID).ToList();
            int product_quantity = 0;
            if (items != null)
            {
                product_quantity = items.Sum(x => (x.ProductQuantity ?? 0));

            }
            return product_quantity;
        }
        
        public int mPerksPoints(int userID)
        {
            // mPerkPoints = $1 * 10
            int price = (int)Math.Floor(CartValue(userID));
            int mPerks = price * 10 ;
            return mPerks;
        }

        public void StoreBadge(int userID, List<string> badges)
        {
            // saves the badges earned by the user into the database. 
            int tier = 1;
            var user_badges = _badge_context.UserBadges.Where(c => c.userID == userID).ToList();
            var count_tier_1 = user_badges.Count(c => c.Teir == 1) ;
            var count_tier_2 = user_badges.Count(c => c.Teir == 2) ;

            if (count_tier_1 == 9)
            {
                tier = 2;
                if (count_tier_2 == 10)
                { 
                    tier = 3;
                }
            }
            
            foreach (var badge in badges)
            {
                if (!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == badge))
                {
                    var badge_earned = new badge
                    {
                        BadgeIndex = _badge_context.UserBadges.Count() + 1,
                        userID = (byte)userID,
                        Badges = badge,
                        Teir = tier
                    };
                    _badge_context.Add(badge_earned);
                    _badge_context.SaveChanges();

                }

            }
        }

        public List<string> TireOneBadges(int userID)
        {
            List<string> badges_triggered = [];
            
            // List of transactions of a certain user. 
            var user_transactions = _transactions_context.Transactions_Test.Where(x =>  x.CustomerId == userID).ToList();

            // List of purple cow products bought by the user.
            var pc = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "PURPLE COW");

            // List of true goodness products bought by the user.
            var tg = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "TRUE GOODNESS");
            
            // List of frederiks products bought by the user.
            var fbm = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FREDERIKS BY MEIJER");
            
            // List of fresh products bought by the user.
            var fs = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FRESH FROM MEIJER");

            // Number of frederiks products in the cart.
            int Frederiks = _context.Cart.Count(x =>  x.CustomerID == userID && x.BrandID == 1);

            // Number of fresh products in the cart.
            int Fresh = _context.Cart.Count(x => x.CustomerID == userID &&  x.BrandID == 2);

            // Number of purple cow products in the cart.
            int Purple_Cow = _context.Cart.Count(x => x.CustomerID == userID && x.BrandID == 4);

            // Number of true goodness products in the cart.
            int True_Goodness = _context.Cart.Count(x => x.CustomerID == userID && x.BrandID == 5);

            // Check to see if the quantity of a frederik branded product is greater or equal to 5.
            bool Frederiks_product_qunatity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 1 && x.ProductQuantity >= 5 );

            // Check to see if the quantity of a fresh branded product is greater or equal to 5.
            bool Fresh_product_quantity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 2 && x.ProductQuantity >= 5);

            // Check to see if the quantity of a purple cow branded product is greater or equal to 5.
            bool Purple_cow_product_quantity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 4 && x.ProductQuantity >= 5);

            // Check to see if the quantity of a true goodness branded product is greater or equal to 5.
            bool True_Goodness_product_quantity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 5 && x.ProductQuantity >= 5);

            // Count of the transactions made by the user. 
            var transaction_check = user_transactions.Count;

            // Sum of donations made by the user. 
            var user_donation = user_transactions.Sum(x => x.Donation);

            // Sum of Total value made by the user. 
            var user_Total = user_transactions.Sum(x => x.Total);

            // Count of coupons of a user. 
            var user_coupons = _coupon_context.UserCoupons.Count(x => x.UserId == userID);

            // $100 dollars spent DONE
            if ((user_Total + CartValue(userID)) >= 100 || CartValue(userID) >= 100)
            {
                if (!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Century"))
                {
                    badges_triggered.Add("Century"); 
                }
            }
            //  5 Frederik’s products purchased DONE
           
            if (Frederiks >= 5 || Frederiks_product_qunatity  || (Frederiks + fbm) >= 5 )
            {
                if (!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Frederiks Champion"))
                {
                    badges_triggered.Add("Frederiks Champion");
                }
            }
            
            // 5 Fresh products purchased DONE
            if (Fresh >= 5 || Fresh_product_quantity || (fs + Fresh) >= 5)
            {
                if (!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Fresh Champion"))
                {
                    badges_triggered.Add("Fresh Champion");
                }
            }
            // 5 purple cow products purchases DONE
            if (Purple_Cow >= 5 || Purple_cow_product_quantity  || (pc + Purple_Cow)  >= 5)
            {
                if (!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Purple Cow Champion"))
                {
                    badges_triggered.Add("Purple Cow Champion");
                }
            }
            // 5 True Goodness products purchased DONE
            if (True_Goodness >= 5 || True_Goodness_product_quantity || (True_Goodness + tg) >= 5 )
            {
                if (!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "True Goodness Champion"))
                {
                    badges_triggered.Add("True Goodness Champion");
                }
            }
            
            // $50 in donations DONE
            if ((user_donation + DonationValue(userID)) >= 50 ||  DonationValue(userID) >= 50 )
            {
                if (!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Donation Champion"))
                {
                    badges_triggered.Add("Donation Champion");
                }
            }
            
            // Firts purchase
            if (transaction_check == 0)
            {
                if (!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "First Timer"))
                {
                    badges_triggered.Add("First Timer");
                }
            }
            
            // second purchase 
            if (transaction_check == 1)
            {
                if (!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Welcome Back"))
                {
                    badges_triggered.Add("Welcome Back");
                }
            }

            return badges_triggered;
            
        }

        public List<string> TireTwoBadges(int userID)
        {
            List<string> badges_triggered = [];

            // List of transactions of a certain user. 
            var user_transactions = _transactions_context.Transactions_Test.Where(x =>  x.CustomerId == userID).ToList();

            // List of purple cow products bought by the user.
            var pc = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "PURPLE COW");

            // List of true goodness products bought by the user.
            var tg = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "TRUE GOODNESS");
            
            // List of frederiks products bought by the user.
            var fbm = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FREDERIKS BY MEIJER");
            
            // List of fresh products bought by the user.
            var fs = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FRESH FROM MEIJER");

            // Number of frederiks products in the cart.
            int Frederiks = _context.Cart.Count(x =>  x.CustomerID == userID && x.BrandID == 1);

            // Number of fresh products in the cart.
            int Fresh = _context.Cart.Count(x => x.CustomerID == userID &&  x.BrandID == 2);

            // Number of purple cow products in the cart.
            int Purple_Cow = _context.Cart.Count(x => x.CustomerID == userID && x.BrandID == 4);

            // Number of true goodness products in the cart.
            int True_Goodness = _context.Cart.Count(x => x.CustomerID == userID && x.BrandID == 5);

            // Check to see if the quantity of a frederik branded product is greater or equal to 15.
            bool Frederiks_product_qunatity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 1 && x.ProductQuantity >= 15 );

            // Check to see if the quantity of a fresh branded product is greater or equal to 15.
            bool Fresh_product_quantity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 2 && x.ProductQuantity >= 15);

            // Check to see if the quantity of a purple cow branded product is greater or equal to 15.
            bool Purple_cow_product_quantity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 4 && x.ProductQuantity >= 15);

            // Check to see if the quantity of a true goodness branded product is greater or equal to 15.
            bool True_Goodness_product_quantity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 5 && x.ProductQuantity >= 15);

            // Sum of discount achieved by the user. 
            var user_coupons = user_transactions.Sum(x => x.Discount);

            // Month of the users Birthday. 
            var customerBday = _customer_context.Customers.Where(x => x.CustomerID == userID).Select(x => x.Birthdate.Month).FirstOrDefault();

            // Sum of donations made by the user. 
            var user_donation = user_transactions.Sum(x => x.Donation);

            // sum of total value by the user.
            var user_Total = user_transactions.Sum(x => x.Total);

            // check to see if the user has a transaction between 6AM to 9AM
            bool hasEarlyBird = user_transactions
            .Any(x =>
            {
                DateTime transactionTime;

                if (DateTime.TryParseExact(
                        x.Date_Time.Replace("@", "").Replace("  "," ").Trim(), 
                        "MMMM dd, yyyy h:mm:ss tt", 
                        System.Globalization.CultureInfo.InvariantCulture,
                        System.Globalization.DateTimeStyles.None, 
                        out transactionTime))
                {
                    var startTime = transactionTime.Date.AddHours(6); // 6 AM
                    var endTime = transactionTime.Date.AddHours(9);   // 9 AM
                    return transactionTime >= startTime && transactionTime < endTime;
                }
                return false; // Exclude entries that couldn't be parsed
            });
            
            Console.WriteLine("time: " + hasEarlyBird );

            // check to see if the user has a transaction between 9PM to Midnight. 
            bool hasNightOwl = user_transactions
                .Any(x =>
                {
                    DateTime transactionTime;
                    if (DateTime.TryParseExact(
                            x.Date_Time.Replace("@", "").Replace("  "," ").Trim(), 
                            "MMMM dd, yyyy h:mm:ss tt", 
                            System.Globalization.CultureInfo.InvariantCulture,
                            System.Globalization.DateTimeStyles.None, 
                            out transactionTime))
                    {
                        var startTime = transactionTime.Date.AddHours(21); // 9 PM
                        var endTime = transactionTime.Date.AddDays(1).AddHours(0); // Midnight
                        return transactionTime >= startTime && transactionTime < endTime;
                    }
                    return false; // Exclude entries that couldn't be parsed
                });  
                
            Console.WriteLine("time: " + hasNightOwl );

            

            // $1000 dollars spent DONE
            if ((user_Total + CartValue(userID)) >= 1000 || CartValue(userID) >= 1000)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Millennium"))
                {
                    badges_triggered.Add("Millennium");  
                }
            }

            //  10 Frederik’s products purchased DONE
            if (Frederiks >= 15 || Frederiks_product_qunatity || (Frederiks + fbm) >= 15 )
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Frederiks Master"))
                {
                    badges_triggered.Add("Frederiks Master");   
                }
               
            }
            // 10 Fresh products purchased DONE
            if (Fresh >= 15 || Fresh_product_quantity  || (fs + Fresh ) >= 15 )
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Fresh Master"))
                {
                    badges_triggered.Add("Fresh Master");   
                }
            }

            // 10 purple cow products purchases DONE
            if (Purple_Cow >= 15 || Purple_cow_product_quantity  || (pc + Purple_Cow) >= 15)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Purple Cow Master"))
                {
                    badges_triggered.Add("Purple Cow Master");   
                }
            }

            // 10 True Goodness products purchased DONE
            if (True_Goodness >= 15 || True_Goodness_product_quantity  || (True_Goodness + tg) >= 15)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "True Goodness Master"))
                {
                    badges_triggered.Add("True Goodness Master"); 
                }
            }


            // $100 in donations DONE
            if ((user_donation + DonationValue(userID)) >= 100 || DonationValue(userID) >= 100)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Donation Master"))
                {
                    badges_triggered.Add("Donation Master");   
                }
            }

            // Make a purchase in your birthday month
            if (customerBday == DateTime.Now.Month)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Birthday Shopper"))
                {
                    badges_triggered.Add("Birthday Shopper");   
                }

            }


            // Saved $100 using coupons
            if (user_coupons >= 100)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Savvy Saver"))
                {
                    badges_triggered.Add("Savvy Saver");   
                }

            }

            // Make a purchase between 6AM and 9AM ..
            if (hasEarlyBird)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Early Bird"))
                {
                    badges_triggered.Add("Early Bird");   
                }

            }

            // Make a purchase between 9PM and 12AM..
            if (hasNightOwl)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Night Owl"))
                {
                    badges_triggered.Add("Night Owl");   
                }

            }

            return badges_triggered;
            
        }

         public List<string> TireThreeBadges(int userID)
        {
            List<string> badges_triggered = [];

            
            // List of transactions of a certain user. 
            var user_transactions = _transactions_context.Transactions_Test.Where(x =>  x.CustomerId == userID).ToList();

            // List of purple cow products bought by the user.
            var pc = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "PURPLE COW");

            // List of true goodness products bought by the user.
            var tg = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "TRUE GOODNESS");
            
            // List of frederiks products bought by the user.
            var fbm = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FREDERIKS BY MEIJER");
            
            // List of fresh products bought by the user.
            var fs = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FRESH FROM MEIJER");

            // Number of frederiks products in the cart.
            int Frederiks = _context.Cart.Count(x =>  x.CustomerID == userID && x.BrandID == 1);

            // Number of fresh products in the cart.
            int Fresh = _context.Cart.Count(x => x.CustomerID == userID &&  x.BrandID == 2);

            // Number of purple cow products in the cart.
            int Purple_Cow = _context.Cart.Count(x => x.CustomerID == userID && x.BrandID == 4);

            // Number of true goodness products in the cart.
            int True_Goodness = _context.Cart.Count(x => x.CustomerID == userID && x.BrandID == 5);

            // Check to see if the quantity of a frederik branded product is greater or equal to 20.
            bool Frederiks_product_qunatity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 1 && x.ProductQuantity >= 35 );

            // Check to see if the quantity of a fresh branded product is greater or equal to 20.
            bool Fresh_product_quantity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 2 && x.ProductQuantity >= 35);

            // Check to see if the quantity of a purple cow branded product is greater or equal to 20.
            bool Purple_cow_product_quantity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 4 && x.ProductQuantity >= 35);

            // Check to see if the quantity of a true goodness branded product is greater or equal to 20.
            bool True_Goodness_product_quantity = _context.Cart.Any(x => x.CustomerID == userID && x.BrandID == 5 && x.ProductQuantity >= 35);

            // Number of transactions made by the user. 
            var transaction_check = user_transactions.Count;

            // List of Transactions where the total was greater than 200$.
            var purcahse = user_transactions.Where(x => x.Total > 200).ToList();
            
            // Sum of donations made by the user. 
            var user_donation = user_transactions.Sum(x => x.Donation);

            // Sum of total made by the user. 
            var user_Total = user_transactions.Sum(x => x.Total);

            // Check to see if the user has made trasanctions during november, december or january (holiday season) and the sum of the total.
            var holiday =  user_transactions
                .Where(x => x.Date_Time.Split(' ')[0] == "November" || x.Date_Time.Split(' ')[0] == "December" || x.Date_Time.Split(' ')[0] == "January")
                .Sum(x => x.Total);
            
            // Hast set of months 
            var months = new HashSet<string> {"January", "February","March", "April", "May", "June", "July", "August" , "Semptember" , "October", "November", "December" };
            
            // Set of month user purchased. 
            var streak =  user_transactions.Select(x => x.Date_Time.Split(' ')[0]).ToHashSet();

            // Check to see if a user made transactions every month. 
            var month_check = months.IsSubsetOf(streak);
            
        

            // $5000 spent DONE
            if ((user_donation + CartValue(userID)) >= 5000 || CartValue(userID) >= 5000)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Eon"))
                {
                    badges_triggered.Add("Eon");   
                }
            }
            //  20 Frederik’s products purchased DONE
            if (Frederiks >= 35 || Frederiks_product_qunatity  || (fbm +Frederiks ) >= 35)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Frederiks Legend"))
                {
                    badges_triggered.Add("Frederiks Legend");   
                }

                
            }
            // 20 Fresh products purchased DONE
            if (Fresh >= 35 || Fresh_product_quantity || (fs + Fresh) >= 35)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Fresh Legend"))
                {
                    badges_triggered.Add("Fresh Legend");   
                }
            }
            // 20 purple cow products purchases DONE
            if (Purple_Cow >= 35 || Purple_cow_product_quantity  || (Purple_Cow + pc) >= 35)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Purple Cow Legend"))
                {
                    badges_triggered.Add("Purple Cow Legend");   
                }
            }
            // 20 True Goodness products purchased DONE
            if (True_Goodness >= 35 || True_Goodness_product_quantity  || (tg + True_Goodness) >= 35)
            {

                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "True Goodness Legend"))
                {
                    badges_triggered.Add("True Goodness Legend"); 
                }
            }
            // $500 in donations DONE
            if ((user_Total + DonationValue(userID)) >= 500 ||  DonationValue(userID) >= 500)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Donation Legend"))
                {
                    badges_triggered.Add("Donation Legend");   
                }

                
            }

            // $2000 dollars spent during holiday season (november - january)
            if (holiday >= 2000)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Holiday Hero"))
                {
                    badges_triggered.Add("Holiday Hero");   
                }


            }
            
            // Place 200 orders total
            if (transaction_check >= 200)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Mega Shopper"))
                {
                    badges_triggered.Add("Mega Shopper");   
                }
            }

            // Make 10 purchases over $200
            if (purcahse.Count > 10)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Big Haul Hero"))
                {
                    badges_triggered.Add("Big Haul Hero");   
                }
            }


            if(month_check)
            {
                if(!_badge_context.UserBadges.Any(x => x.userID == userID  && x.Badges == "Streak Holder"))
                {
                    badges_triggered.Add("Streak Holder");   
                }
            }

            return badges_triggered;
            
        }


        public decimal SubTotal( int userID)
        {       
            // Item total +  Tax.     
            return CartValue(userID) * 1.06M;

        }

        public decimal EstimatedTotal(int userID)
        {
            // Subtotal - discount. 
            decimal total = 0.00M;
            if (CartValue(userID) > 0)
            {
                total += SubTotal(userID);
            }
            return total;

        }

    }
}

