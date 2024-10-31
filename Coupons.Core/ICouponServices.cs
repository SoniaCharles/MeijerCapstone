using Coupons.DB;

namespace Coupons.Core
{
    public interface ICouponServices
    {
        List<Coupon> GetCoupons(int level);
        bool CheckCoupon(string type, string criteria, int level, int userId);
        decimal ApplyCoupon( string type, string criteria, int level, int userId);
    }
}