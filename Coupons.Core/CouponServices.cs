using Coupons.DB;
using System.Linq;

using Microsoft.EntityFrameworkCore;

namespace Coupons.Core
{
    public class CouponServices : ICouponServices
    {

        private CouponsDbContext _context;

        public CouponServices (CouponsDbContext context)
        {
            _context = context;
        }
        
        public List<Coupon> GetCoupons(int level)
        {
            return _context.Coupons.Where(x => x.mPerksLevel == level).ToList();
        }
    }
}