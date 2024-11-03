using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coupons.DB
{
    public class Coupon
    {
        [Key]
        public byte CouponId {get; set;}

        public string CouponType {get; set;}
        public string CouponCriteria {get; set; }
        public byte mPerksLevel {get; set;}
        public int mPerksPointsThreshold {get; set;}
    }
}