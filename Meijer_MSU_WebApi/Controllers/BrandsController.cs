using Microsoft.AspNetCore.Mvc;
using Brands.Core;


// sends http reqeusts to web app
namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class BrandsController : ControllerBase
    {
        private IBrandsServices _brandsServices;

        public BrandsController(IBrandsServices brandsServices)
        {
            _brandsServices = brandsServices;   
        }

        [HttpGet]
        public IActionResult GetBrands() 
        {
            return Ok(_brandsServices.GetBrands());
        }

        [HttpGet("{id}", Name = "GetBrand")]
        public IActionResult GetBrand(int id) 
        {
            return Ok(_brandsServices.GetBrand(id));
        }

     

    


    }
}