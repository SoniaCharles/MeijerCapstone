using System.ComponentModel.DataAnnotations;

namespace Coupons.DB
{
    // response when a coupon is applied
    public class CouponReturn
    {
        public decimal Discount {get; set;}
        public byte Coupon {get; set;}
        public int mPerks {get; set;}
        public bool FirstCoupon {get; set;}
    }

}