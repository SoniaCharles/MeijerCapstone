using Microsoft.AspNetCore.Mvc;
using Cart.DB;
using Cart.Core;
using Swashbuckle.AspNetCore.Annotations;


namespace backend_cart.Controllers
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

        [HttpPost("AddProduct")]
        public IActionResult AddProducts(int id)
        {
            _cartServices.AddProducts(id);
            return Ok("Product Added!");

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
            return Ok("Reduced Quantity!");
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
             return Ok("Cleared Cart!");
        }

    }
}

// sources:
// https://learn.microsoft.com/en-us/dotnet/api/system.linq?view=net-8.0
// https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.firstordefault?view=net-8.0