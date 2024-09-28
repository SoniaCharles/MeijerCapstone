using Microsoft.AspNetCore.Mvc;
using Products.Core;



// sends http reqeusts to web app
namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class ProductsController : ControllerBase
    {
        private IProductsServices _productsServices;
      

        public ProductsController(IProductsServices productsServices)
        {
            _productsServices = productsServices;
            
        }

        [HttpGet]
        public IActionResult GetProducts()
        {
            return Ok(_productsServices.GetProducts());
        }

     
       






    }
}