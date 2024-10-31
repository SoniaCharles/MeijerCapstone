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

        [HttpGet("GetCoupons/{level}")]
        public IActionResult GetCoupons (int level)
        {
            return Ok(_couponServices.GetCoupons(level));
        }

        [HttpPost("ApplyCoupon/{userId}")]
        public IActionResult ApplyCoupon([FromBody] CouponRequest request, int userId)
        {
            return Ok(_couponServices.ApplyCoupon(request.couponType, request.couponCriteria, request.level, userId));

        }


    }
}