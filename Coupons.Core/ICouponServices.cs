using Coupons.DB;

namespace Coupons.Core
{
    public interface ICouponServices
    {
        List<Coupon> GetCoupons(int level,int userID);
        bool CheckCoupon(string type, string criteria, int level, int userId);
        CouponReturn ApplyCoupon( string type, string criteria, int level, int userId);
        void AddCoupon (int coupon_id, int userId);
    }
}