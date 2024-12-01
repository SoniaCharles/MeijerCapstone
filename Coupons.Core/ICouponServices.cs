using Coupons.DB;

namespace Coupons.Core
{
    public interface ICouponServices
    {
        // Function to show the coupons available.
        List<Coupon> GetCoupons(int level,int userID);

        // Applies coupon to the cart.
        CouponReturn ApplyCoupon( string type, string criteria, int level, int userId);

        // Adds the used coupon to the users earned coupons database. 
        void AddCoupon (int coupon_id, int userId);

        // Function to the coupon details for a given coupon id. 
        Coupon GetCoupon(int coupon_id);
    }
}
