using Coupons.DB;
using System.Linq;
using Cart.DB;
using Transactions_Test.DB;
using UserCoupons.DB;
using Cart.Core;


using Microsoft.EntityFrameworkCore;

namespace Coupons.Core
{
    public class CouponServices : ICouponServices
    {

        private CouponsDbContext _context;

        private CartDbContext _cart_context;

        private Transactions_TestDbContext _transactions_context;

        private UserCouponsDbContext _coupons_context;

        private ICartServices _cartServices ;




        public CouponServices (CouponsDbContext context, 
                            CartDbContext cart_context, 
                            Transactions_TestDbContext transactions_context, 
                            UserCouponsDbContext coupons_context, 
                            ICartServices cartServices 
                            )
        {
            _context = context;
            _cart_context = cart_context;
            _transactions_context = transactions_context;
            _coupons_context = coupons_context;
            _cartServices = cartServices;
            
        }

        public List<Coupon> GetCoupons(int level, int userID)
        {
            // mPerk points earned by the user. 
            var points = _transactions_context.Transactions_Test.Where(x => x.CustomerId == userID).Sum(x => x.mPerks_points);

            // List of coupons earned by the user.
            var user_coupon = _coupons_context.UserCoupons.Where(x => x.UserId == userID).Select(x => x.CouponId).ToList();
            
            // returns a list of coupons based on teh mPerks threshold and the ones that are not used. 
            return _context.Coupons.Where(x => x.mPerksLevel == level && x.mPerksPointsThreshold <= points && !user_coupon.Contains(x.CouponId)).ToList();
        }

        public CouponReturn ApplyCoupon(string type, string criteria, int level, int userId)
        {

            decimal discount = 0.0M;
            int mPerks = 0;
            var id = 0;
            bool awarded = false;

            
            // Coupon Id from the database. 
            var coupon_id = _context.Coupons.Where(x => x.mPerksLevel == level && x.CouponType == type && x.CouponCriteria == criteria)
                .Select(x => x.CouponId).FirstOrDefault();


            // 50% Off One Purple Cow item 
            if (coupon_id == 1 )
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var pc = _cart_context.Cart.FirstOrDefault(x => x.CustomerID == userId && x.BrandID == 4  );
                    if (pc != null)
                    {
                        // match is made then the discount amount is calculated
                        discount = pc.RetailPrice * 0.5M;
                        id = coupon_id;
                    }
                }
                else
                {
                    discount = -1;

                }
                
            }
            
            // Buy 1, Get 1 50% on Any Frederik’s Bakery Item
            if (coupon_id == 2)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var fd = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 1 && x.ProductCategory == "Bakery").ToList();
                    if (fd.Count >= 2)
                    {
                        // match is made then the discount amount is calculated
                        var fd_2 = fd.Skip(1).First();
                        discount = fd_2.RetailPrice * 0.5M;
                        id = coupon_id;
                    }
                }
                else
                {
                    discount = -1;
                }
            }

            // $5 Off When You Spend $50 on Groceries
            if (coupon_id == 3)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var total = _cartServices.CartValue(userId);
                    if (total >= 50)
                    {
                        // match is made then the discount amount is calculated
                        discount = 5;
                        id = coupon_id;
                    }
                }
                else
                {
                    discount = -1;
                }

            }

            // Save 10% on All Fresh Produce
            if (coupon_id == 4)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var fs = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 2 && x.ProductCategory == "Produce").ToList();
                    if (fs.Count != 0)
                    {
                        foreach(var item in fs)
                        {
                            // match is made then the discount amount is calculated
                            var price = item.RetailPrice * 0.10M;
                            discount += price;

                        }
                        id = coupon_id;
                    }
                }
                else
                {
                    discount = -1;
                }
                
            }

            // Buy 1, Get 1 50% Off on True Goodness Snack Item
            if (coupon_id == 5)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var tg = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 5 && x.ProductCategory == "Snacks").ToList();
                    if (tg.Count >= 2)
                    {
                        // match is made then the discount amount is calculated
                        var tg_2 = tg.Skip(1).First();
                        discount = tg_2.RetailPrice * 0.5M;
                        id = coupon_id;
                    }
                }
                else
                {
                    discount = -1;
                } 
            }

            // Free Meijer product with Any $25 Grocery Purchase
            if (coupon_id == 7)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var total = _cartServices.CartValue(userId);
                    var mj = _cart_context.Cart.FirstOrDefault(x => x.CustomerID == userId && x.BrandID == 3);

                    if (total >= 25 && mj != null)
                    {
                        // match is made then the discount amount is calculated
                        discount = mj.RetailPrice;
                        id = coupon_id;
                    }
                }
                else
                {
                    discount = -1;
                }
            }

            // BOGO Free on any Purple Cow products
            if (coupon_id == 8)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var pc = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 4).ToList();
                    if (pc.Count >= 2)
                    {
                        // match is made then the discount amount is calculated
                        var pc_2 = pc.Skip(1).First();
                        discount = pc_2.RetailPrice;
                        id = coupon_id;
                    }
                }
                else
                {
                    discount = -1;
                }
            }

            // 20% Off Entire Purchase
            if (coupon_id == 9)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // match is made then the discount amount is calculated
                    var total = _cartServices.CartValue(userId);
                    discount = total * 0.20M;
                    id = coupon_id;
                }
                else
                {
                    discount = -1;
                }
            }
            
            // double the mPerk points on Entire Purchase. 
            if (coupon_id == 10)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    // match is made then the discount amount is calculated
                    mPerks = 1;
                    id = coupon_id;
                }
                else
                {
                    discount = -1;
                }
            }
            
            // Two Free True Goodness product with Any $10 Purchase
            if (coupon_id == 12)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var total = _cartServices.CartValue(userId);
                    var tg = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 5).ToList();

                    if (total >= 10 && tg.Count >= 2)
                    {
                        // match is made then the discount amount is calculated
                        var take_2 = tg.Take(2).Select(x => x.RetailPrice);
                        foreach(var price in take_2)
                        {
                            discount += price;
                        }
                        id = coupon_id;
                        
                    }

                }
                else
                {
                    discount = -1;
                }
            }

            // Buy 1, Get 2 Free Purple Cow tubs
            if (coupon_id == 14)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var pc = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 4 && x.ProductCategory == "Tubs").ToList();
                    if (pc.Count >= 3)
                    {
                        // match is made then the discount amount is calculated
                        var pc_2 = pc.Skip(1).ToList();
                        var take_2 = pc_2.Take(2).Select(x => x.RetailPrice);
                        foreach(var price in take_2)
                        {
                            discount += price;
                        }
                        id = coupon_id;
                    }
                }
                else
                {
                    discount  = -1;
                }
            }

            // 30% Off any Meijer products
            if (coupon_id == 15)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var mj = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 3).ToList();
                    if (mj != null)
                    {
                        // match is made then the discount amount is calculated
                        foreach(var m in mj)
                        {
                            discount  += m.RetailPrice * 0.30M;
                        }
                        id = coupon_id;
                    }
                }
                else
                {
                    discount =  -1;
                }
            }

            // $50 off purchases of $150
            if (coupon_id == 16)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var total = _cartServices.CartValue(userId);
                    if (total >= 150)
                    {
                        // match is made then the discount amount is calculated
                        discount = 50;
                        id = coupon_id;
                    }
                }
                else
                {
                    discount = -1;
                }
            }

            // 50% Off any order that has at least one item from every brand
            if (coupon_id == 17)
            {
                // Checks if the coupon is already been used by the user. 
                if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                {
                    // if not check for the criteria match
                    var total = _cartServices.CartValue(userId);
                    var fd = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 1  ).ToList();
                    var fs = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 2  ).ToList();
                    var mj = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 3  ).ToList();
                    var pc = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 4  ).ToList();
                    var tg = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 5  ).ToList();

                    if (fd != null && fs != null && mj != null && pc != null && tg != null)
                    {
                        // match is made then the discount amount is calculated
                        discount = total * 0.50M;
                        id = coupon_id;
                    }

                }
                else
                {
                    discount = -1;
                }

            }

            // check to see if a coupon is being used for the first time by the user. 
            var coupons = _coupons_context.UserCoupons.Where(x => x.UserId == userId).ToList();
            if (coupons.Count == 0 && discount > 0)
            {
                awarded = true;
            }
            else
            {
                awarded = false;
            }
            
            // Returns discount that will be applied, 
            // the applied coupon id, 
            // mPerks earned through using a coupon,
            // and the boolean value of frist coupon check.
            var coupon_added = new CouponReturn
            {
                Discount = discount,
                Coupon = (byte)id,
                mPerks = mPerks,
                FirstCoupon = awarded

            };

            return coupon_added;
        }

        public void AddCoupon (int coupon_id, int userId)
        {
            // If coupon not found in the users coupons then add it and save the changes to the user coupons. 
            if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
            {
                // creates a new row with the coupon used by the user to the UserCoupons Database.
                var newCoupon = new UserCoupon
                {
                    Index = _coupons_context.UserCoupons.Count() + 1,
                    UserId = (byte)userId,
                    CouponId = (byte)coupon_id,
                };
                // Adds it and saves it to the database. 
                _coupons_context.Add(newCoupon);
                _coupons_context.SaveChanges();
            } 
        }

        // gets the coupon details for a given coupon id. 
        public Coupon GetCoupon(int coupon_id)
        {
            var coupon = _context.Coupons.FirstOrDefault(x => x.CouponId == coupon_id);
            return coupon;
        }

    }
}
