using Coupons.DB;

namespace Coupons.Core
{
    public interface ICouponServices
    {
        List<Coupon> GetCoupons(int level);
    }
}