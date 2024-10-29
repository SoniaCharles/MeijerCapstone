using Microsoft.AspNetCore.Mvc;
using Transactions_Test.DB;
using Meijer_MSU_WebApi.Models;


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

        [HttpGet("{userID}")]
        public async Task<IActionResult> GetUsermPerksPoints(int userID)
        {
            var points = _transactions_context.Transactions_Test.Where(x => x.CustomerId == userID).Sum(x => x.mPerks_points);
            var level = await GetLevel( userID, points ?? 0);

            var mPerkResponse = new mPerksResponse
            {
                mPerksPoints = points,
                Level = level

            };
            Console.WriteLine("mPerks points: ", mPerkResponse.mPerksPoints);
            Console.WriteLine("mPerks level: ", mPerkResponse.Level);

            return Ok(mPerkResponse);
        }

        [HttpGet]
        public async Task<string> GetLevel(int userID,int points)
        {

            var level = "";
            if (points <= 25000)
            {
                level = "Bronze";
            }
            if (points >= 25001 && points <= 60000)
            {
                level = "Silver";
            }

            if (points >= 60001 && points <= 100000)
            {
                level = "Gold";
            }

            if (points > 100000)
            {
                level = "Platinum";
            }
            return level;

        }

    
    }
}