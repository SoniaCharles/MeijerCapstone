using System.ComponentModel.DataAnnotations;

namespace Meijer_MSU_WebApi.Models
{
    public class CouponRequest
    {
        public string couponType {get; set;}
        public string couponCriteria {get; set;}
        public int level {get; set;}
        
    }

}