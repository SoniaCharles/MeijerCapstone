using Microsoft.AspNetCore.Mvc;
using Coupons.Core;
using Coupons.DB;
using Meijer_MSU_WebApi.Models;
namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("coupons/")]
    public class CouponsController: ControllerBase
    {
        private ICouponServices _couponServices;

        public  CouponsController( ICouponServices couponServices)
        {
            _couponServices = couponServices;
        }

        [HttpGet("GetCoupons/{level}/{userID}")]
        public IActionResult GetCoupons (int level, int userID)
        {
            return Ok(_couponServices.GetCoupons(level, userID));
        }

        [HttpPost("ApplyCoupon/{userId}")]
        public IActionResult ApplyCoupon([FromBody] CouponRequest request, int userId)
        {
            return Ok(_couponServices.ApplyCoupon(request.couponType, request.couponCriteria, request.level, userId));

        }

        [HttpPost("AddCoupon/{userId}/{coupon_id}")]
        public IActionResult AddCoupon (int coupon_id, int userId,[FromBody] AddCouponRequest request)
        {
            _couponServices.AddCoupon(coupon_id, userId, request.discount);
            return Ok("coupon Added!");
        }



    }
}