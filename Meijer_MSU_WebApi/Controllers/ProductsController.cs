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
        public IActionResult GetProducts(string? brand = null, string? category = null, string? sort = null)
        {
            return Ok(_productsServices.GetProducts(brand, category, sort));
        }

        [HttpGet("urls", Name = "GetProductsImgURL")]
        public IActionResult GetProductsImgURL([FromQuery] List<string> products)
        {
            return Ok(_productsServices.GetProductsImgURL(products));
        }    
        [HttpGet("search")]
        public IActionResult Search(string searchTerm, string sort)
        {
            var results = _productsServices.SearchProducts(searchTerm, sort);
            return Ok(results);
        }



    }
}