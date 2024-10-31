using Coupons.DB;
using System.Linq;
using Cart.DB;

using Microsoft.EntityFrameworkCore;

namespace Coupons.Core
{
    public class CouponServices : ICouponServices
    {

        private CouponsDbContext _context;

        private CartDbContext _cart_context;

        public CouponServices (CouponsDbContext context, CartDbContext cart_context)
        {
            _context = context;
            _cart_context = cart_context;
        }

        public List<Coupon> GetCoupons(int level)
        {
            return _context.Coupons.Where(x => x.mPerksLevel == level).ToList();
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

        public decimal ApplyCoupon(string type, string criteria, int level, int userId)
        {
            decimal discount = 0.0M;

            bool apply = CheckCoupon(type, criteria, level, userId);
            
            if (apply)
            {
                var coupon_id = _context.Coupons.Where(x => x.mPerksLevel == level && x.CouponType == type && x.CouponCriteria == criteria)
                .Select(x => x.CouponId).FirstOrDefault();

                if (coupon_id == 1)
                {
                    var pc = _cart_context.Cart.FirstOrDefault(x => x.CustomerID == userId && x.BrandID == 4  );
                    discount = pc.RetailPrice * 0.5M;
                }

                if (coupon_id == 2)
                {
                    var fd = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 1 && x.ProductCategory == "Bakery").ToList();
                    if (fd.Count >= 2)
                    {
                        var fd_2 = fd.Skip(1).First();
                        discount = fd_2.RetailPrice * 0.5M;
                    }
                }

                if (coupon_id == 5)
                {
                    var tg = _cart_context.Cart.Where(x => x.CustomerID == userId && x.BrandID == 5 && x.ProductCategory == "Snacks").ToList();
                    if (tg.Count >= 2)
                    {
                        var tg_2 = tg.Skip(1).First();
                        discount = tg_2.RetailPrice * 0.5M;
                    }

                }

            }

            return Math.Round(discount,2);
        }
    }
}