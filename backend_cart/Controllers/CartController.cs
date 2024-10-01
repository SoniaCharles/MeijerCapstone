using Microsoft.AspNetCore.Mvc;
using System.Linq;
using backend_cart.CartCore;
using backend_cart.CartDB;

namespace backend_cart.Controllers
{
    [ApiController]
    [Route("cart/")]
    public class CartController : ControllerBase
    {
        public static List<Cart> cart = [];


        [HttpGet("GetCartItems")]
        public IActionResult GetCartItems()
        {
            return Ok(cart);

        }

        [HttpPost("AddProduct")]
        public IActionResult AddProducts(Cart product)
        {
            // Finds the item in the cart. 
            var item = cart.FirstOrDefault(x => x.ProductIndex == product.ProductIndex);

            var occurance = cart.Select(x => x.ProductIndex == product.ProductIndex).ToList();
            // No trace of the item in the list then add the product to cart. 
            if (occurance.Count == 0 || item == null)
            {
                //Adding product to the cart
                cart.Add(product);
            }
            else 
            //Found a trace of the item
            {
                // increase the product quantity. 
                item.ProductQuantity += product.ProductQuantity;
            }
            return Ok(cart);

        }

        [HttpDelete("RemoveProduct/{id}")]
        public IActionResult RevomeProducts(int id)
        {
            var item = cart.Where(x => x.ProductIndex != id).ToList();
            if(item != null)
            {
                cart = item;
            }
            return Ok(cart);
        }

        [HttpGet("CartValue")]
        public IActionResult CartValue()
        {
            decimal price = cart.Sum(x => x.RetailPrice * x.ProductQuantity);
            return Ok(price);

        }


        [HttpGet("DonationValue")]
        public IActionResult DonationValue()
        {
             var brands = cart.Select(x => x.BrandID).Distinct().ToList();
            if (brands.Count > 3)
            {
                var Prices_List = cart.OrderBy((x => x.RetailPrice)).ToList();
                decimal high_value = Prices_List.Select(y => y.RetailPrice).ToList().Max();
                var other_value_List = Prices_List.Where(z => z.RetailPrice != high_value).ToList();
                decimal other_donation_value = other_value_List.Sum( p => p.RetailPrice * 0.5M);
                return Ok(high_value + other_donation_value);
            }
            else {return Ok(0);}

        }

        [HttpPost("ClearCart")]
        public IActionResult ClearCart()
        {
            cart = [];
            return Ok(cart);
        }

    }
}

// sources:
// https://learn.microsoft.com/en-us/dotnet/api/system.linq?view=net-8.0
// https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.firstordefault?view=net-8.0