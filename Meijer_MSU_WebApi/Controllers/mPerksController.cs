using Microsoft.AspNetCore.Mvc;
using Transactions_Test.DB;


// sends http reqeusts to web app
namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("mPerks/")]

    public class mPerksController : ControllerBase
    {
        private readonly Transactions_TestDbContext _transactions_context;

        public mPerksController(Transactions_TestDbContext transactions_context)
        {
            _transactions_context = transactions_context;
        }

        [HttpGet("mPerksPoints/{userID}")]
        public IActionResult GetUsermPerksPoints(int userID)
        {
            var points = _transactions_context.Transactions_Test.Where(x => x.CustomerId == userID).Sum(x => x.mPerks_points);
            return Ok(points);
        }

    
    }
}