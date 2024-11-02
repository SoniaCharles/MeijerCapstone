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
                            ICartServices cartServices)
        {
            _context = context;
            _cart_context = cart_context;
            _transactions_context = transactions_context;
            _coupons_context = coupons_context;
            _cartServices = cartServices;
        }

        public List<Coupon> GetCoupons(int level, int userID)
        {
            var points = _transactions_context.Transactions_Test.Where(x => x.CustomerId == userID).Sum(x => x.mPerks_points);

            return _context.Coupons.Where(x => x.mPerksLevel == level && x.mPerksPointsThreshold < points).ToList();
        }

        public bool CheckCoupon(string type, string criteria, int level,  int userId )
        {
            var CanApply = false;
            var coupon_id = _context.Coupons.Where(x => x.mPerksLevel == level && x.CouponType == type && x.CouponCriteria == criteria)
            .Select(x => x.CouponId).FirstOrDefault();

            if (coupon_id == 1)
            {
                var pc = _cart_context.Cart.FirstOrDefault(x => x.CustomerID == userId && x.BrandID == 4);
                if (pc != null)
                {
                    CanApply = true;
                }
            }
            if (coupon_id == 2)
            {
                var fd = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 1 && x.ProductCategory == "Bakery").ToList();
                if (fd.Count >= 2)
                {
                    CanApply = true;
                }
            }

            if (coupon_id == 3)
            {
                var total = _cartServices.CartValue(userId);
                if (total >= 50)
                {
                    CanApply = true;
                }



            }
            if (coupon_id == 4)
            {
                var fs = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 2 && x.ProductCategory == "Produce").ToList();
                if (fs != null)
                {
                    CanApply = true;
                }

            }
            if (coupon_id == 5)
            {
                var tg = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 5 &&  x.ProductCategory == "Snacks").ToList();
                if (tg.Count >= 2)
                {
                    CanApply = true;
                }
            }

            return CanApply;
        }

        public CouponReturn ApplyCoupon(string type, string criteria, int level, int userId)
        {
            decimal discount = 0.0M;

            bool apply = CheckCoupon(type, criteria, level, userId);
            
            var id = 0;
            if (apply)
            {
                var coupon_id = _context.Coupons.Where(x => x.mPerksLevel == level && x.CouponType == type && x.CouponCriteria == criteria)
                .Select(x => x.CouponId).FirstOrDefault();

                if (coupon_id == 1 )
                {
                    if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                    {
                        var pc = _cart_context.Cart.FirstOrDefault(x => x.CustomerID == userId && x.BrandID == 4  );
                        discount = pc.RetailPrice * 0.5M;
                        id = coupon_id;
                    }
                    else
                    {
                        discount = -1;

                    }
                   
                }

                if (coupon_id == 2)
                {
                    if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                    {
                        var fd = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 1 && x.ProductCategory == "Bakery").ToList();
                        if (fd.Count >= 2)
                        {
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

                if (coupon_id == 3)
                {
                    if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                    {
                        var total = _cartServices.CartValue(userId);
                        if (total >= 50)
                        {
                            discount = 5;
                            id = coupon_id;
                        }
                    }
                    else
                    {
                        discount = -1;
                    }

                }

                if (coupon_id == 4)
                {
                    if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                    {
                        var fs = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 2 && x.ProductCategory == "Produce").ToList();
                        if (fs.Count != null)
                        {
                            foreach(var item in fs)
                            {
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

                if (coupon_id == 5)
                {
                    if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
                    {
                        var tg = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 5 && x.ProductCategory == "Snacks").ToList();
                        if (tg.Count >= 2)
                        {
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

            }

            var coupon_added = new CouponReturn
            {
                Discount = discount,
                Coupon = (byte)id

            };

            return coupon_added;
        }

        public void AddCoupon (int coupon_id, int userId)
        {
            if(!_coupons_context.UserCoupons.Any(x => x.UserId == userId && x.CouponId == coupon_id))
            {
                var newCoupon = new UserCoupon
                {
                    Index = _coupons_context.UserCoupons.Count() + 1,
                    UserId = (byte)userId,
                    CouponId = (byte)coupon_id,
                };
                _coupons_context.Add(newCoupon);
                _coupons_context.SaveChanges();
            } 
        }

    }
}