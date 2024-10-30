using Microsoft.AspNetCore.Mvc;
using Coupons.Core;
using Coupons.DB;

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
    }
}