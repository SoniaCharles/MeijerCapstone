using Microsoft.AspNetCore.Mvc;
using Cart.DB;
using Cart.Core;


namespace Meijer_MSU_WebApi.Controllers
{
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
            _cartServices.AddProducts(id, userID);
            return Ok(new{message = "Product Added!"});

        }

        [HttpDelete("RemoveProduct/{id}/{userID}")]
        public IActionResult RevomeProducts(int id, int userID)
        {
            _cartServices.RevomeProducts(id, userID);
            return Ok("Product Removed!");
        }

        [HttpDelete("ReduceQuantity/{id}/{userID}")]
        public IActionResult ReduceQuantity(int id, int userID)
        {
            _cartServices.ReduceQuantity(id, userID);
            return Ok(new{message = "Reduced Quantity!"});
        }

        [HttpPost("IncreaseQuantity/{id}/{userID}")]
        public IActionResult IncreaseQuantity(int id, int userID)
        {
            _cartServices.IncreaseQuantity(id, userID);
            return Ok(new{message = "Increased Quantity!"});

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
            return Ok(new{message = "Cleared Cart!"});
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

        [HttpGet("BadgesTriggered/{userID}")]
        public IActionResult TireOneBadges(int userID)
        {
            return Ok(_cartServices.TireOneBadges(userID));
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