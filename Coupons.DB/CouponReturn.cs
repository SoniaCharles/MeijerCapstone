using System.ComponentModel.DataAnnotations;

namespace Coupons.DB
{
    public class CouponReturn
    {
        public decimal Discount {get; set;}
        public byte Coupon {get; set;}
        
    }

}