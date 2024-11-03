using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace UserCoupons.DB
{
    public class UserCoupon
    {
        [Key]
        public int Index {get; set;}
        
        public byte UserId {get; set;}
        public byte CouponId {get; set;}
        public decimal Discount {get; set;}

    }
}