using Microsoft.AspNetCore.Mvc;
using Cart.DB;
using Cart.Core;
using Meijer_MSU_WebApi.Models;



namespace Meijer_MSU_WebApi.Controllers
{
    // controller that handles all kinds of api calls made regrading the cart. 
    // Example: Add to cart, Increase/ decrease quntity, item total, estiamted total, mPerks points, donation value, badges earned. 
    [ApiController]
    [Route("cart/")]
    public class CartController : ControllerBase
    {
        public static List<ShoppingCart> cart = [];

        private ICartServices _cartServices ;


        public CartController(ICartServices cartServices )
        {
            _cartServices = cartServices;   
        }

        [HttpGet("GetCartItems/{userID}")]
        public IActionResult GetCartItems(int userID)
        {
            return Ok(_cartServices.GetCartItems(userID));

        }

        [HttpPost("AddProduct/{id}/{userID}")]
        public IActionResult AddProducts(int id, int userID)
        {
            
            return Ok(_cartServices.AddProducts(id, userID));

        }

        [HttpDelete("RemoveProduct/{id}/{userID}")]
        public IActionResult RevomeProducts(int id, int userID)
        {
            
            return Ok(_cartServices.RevomeProducts(id, userID));
        }

        [HttpDelete("ReduceQuantity/{id}/{userID}")]
        public IActionResult ReduceQuantity(int id, int userID)
        {
            
            return Ok(_cartServices.ReduceQuantity(id, userID));
        }

        [HttpPost("IncreaseQuantity/{id}/{userID}")]
        public IActionResult IncreaseQuantity(int id, int userID)
        {
            
            return Ok(_cartServices.IncreaseQuantity(id, userID));

        }

        [HttpGet("CartValue/{userID}")]
        public IActionResult CartValue(int userID)
        {
            return Ok(_cartServices.CartValue(userID));
        }


        [HttpGet("DonationValue/{userID}")]
        public IActionResult DonationValue(int userID)
        {
            return Ok(_cartServices.DonationValue(userID));

        }

        [HttpPost("ClearCart/{userID}")]
        public IActionResult ClearCart(int userID)
        {
           _cartServices.ClearCart(userID);
            return Ok("Cleared Cart!" );
        }

        [HttpGet("ProductsQuantity/{userID}")]
        public IActionResult ProductsQuantity(int userID)
        {
            return Ok(_cartServices.ProductsQuantity(userID));
        }

        [HttpGet("mPerksPoints/{userID}")]
        public IActionResult mPerksPoints(int userID)
        {
            return Ok(_cartServices.mPerksPoints(userID));
        }

        [HttpPost("badge/{userID}")]
        public IActionResult StoreBadge(int userID, [FromBody] BadgeRequest badgeRequest)
        {
            _cartServices.StoreBadge(userID, badgeRequest.Badges);
            return Ok("New Badge Added");
        }

        [HttpGet("BadgesTriggered1/{userID}")]
        public IActionResult TireOneBadges(int userID)
        {
            return Ok(_cartServices.TireOneBadges(userID));
        }

        [HttpGet("BadgesTriggered2/{userID}")]
        public IActionResult TireTwoBadges(int userID)
        {
            return Ok(_cartServices.TireTwoBadges(userID));
        }

        [HttpGet("BadgesTriggered3/{userID}")]
        public IActionResult TireThreeBadges(int userID)
        {
            return Ok(_cartServices.TireThreeBadges(userID));
        }


        [HttpGet("SubTotal/{userID}")]
        public IActionResult SubTotal(int userID)
        {
            return Ok(_cartServices.SubTotal( userID));
        }

        [HttpGet("EstimatedTotal/{userID}")]
        public IActionResult EstimatedTotal(int userID)
        {
            return Ok(_cartServices.EstimatedTotal( userID));
        }
    }
}

// sources:
// https://learn.microsoft.com/en-us/dotnet/api/system.linq?view=net-8.0
// https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.firstordefault?view=net-8.0