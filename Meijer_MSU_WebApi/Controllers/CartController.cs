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

        [HttpGet("GetCartItems")]
        public IActionResult GetCartItems()
        {
            return Ok(_cartServices.GetCartItems());

        }

        [HttpPost("AddProduct/{id}")]
        public IActionResult AddProducts(int id)
        {
            _cartServices.AddProducts(id);
            return Ok(new{message = "Product Added!"});

        }

        [HttpDelete("RemoveProduct/{id}")]
        public IActionResult RevomeProducts(int id)
        {
            _cartServices.RevomeProducts(id);
            return Ok("Product Removed!");
        }

        [HttpDelete("ReduceQuantity/{id}")]
        public IActionResult ReduceQuantity(int id)
        {
            _cartServices.ReduceQuantity(id);
            return Ok(new{message = "Reduced Quantity!"});
        }

        [HttpPost("IncreaseQuantity/{id}")]
        public IActionResult IncreaseQuantity(int id)
        {
            _cartServices.IncreaseQuantity(id);
            return Ok(new{message = "Increased Quantity!"});

        }

        [HttpGet("CartValue")]
        public IActionResult CartValue()
        {
            return Ok(_cartServices.CartValue());
        }


        [HttpGet("DonationValue")]
        public IActionResult DonationValue()
        {
            return Ok(_cartServices.DonationValue());

        }

        [HttpPost("ClearCart")]
        public IActionResult ClearCart()
        {
            _cartServices.ClearCart();
            return Ok(new{message = "Cleared Cart!"});
        }

        [HttpGet("ProductsQuantity")]
        public IActionResult ProductsQuantity()
        {
            return Ok(_cartServices.ProductsQuantity());
        }

        [HttpGet("mPerksPoints")]
        public IActionResult mPerksPoints()
        {
            return Ok(_cartServices.mPerksPoints());
        }

        [HttpGet("BadgesTriggered")]
        public IActionResult TireOneBadges()
        {
            return Ok(_cartServices.TireOneBadges());
        }

        [HttpGet("SubTotal")]
        public IActionResult SubTotal()
        {
            return Ok(_cartServices.SubTotal());
        }

        [HttpGet("EstimatedTotal")]
        public IActionResult EstimatedTotal()
        {
            return Ok(_cartServices.EstimatedTotal());
        }
    }
}

// sources:
// https://learn.microsoft.com/en-us/dotnet/api/system.linq?view=net-8.0
// https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.firstordefault?view=net-8.0