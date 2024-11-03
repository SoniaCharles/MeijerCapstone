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
        public async Task<IActionResult> GetUsermPerks(int userID)
        {
            var points = _transactions_context.Transactions_Test.Where(x => x.CustomerId == userID).Sum(x => x.mPerks_points);
            var donation = _transactions_context.Transactions_Test.Where(x => x.CustomerId == userID).Sum(x => x.Donation);

            var level = await GetLevel( userID, points ?? 0);

            string year = DateTime.Now.Year.ToString();
            var user_transactions = _transactions_context.Transactions_Test.Where(e => e.CustomerId == userID).ToList();
            var count = user_transactions.Count(e => e.Date_Time.Split('@')[0].Contains(year));

            
            var mPerkResponse = new mPerksResponse
            {
                mPerksPoints = points,
                Donation = donation,
                Level = level,
                Streak = count

            };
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