using Microsoft.AspNetCore.Mvc;
using Transactions_Test.DB;
using UserBadges.DB;

using Meijer_MSU_WebApi.Models;


// sends http reqeusts to web app
namespace Meijer_MSU_WebApi.Controllers
{
    // controller that deals with all kinds of api calls made regarding mPerks page.
    [ApiController]
    [Route("mPerks/")]

    public class mPerksController : ControllerBase
    {
        private readonly Transactions_TestDbContext _transactions_context;
        private readonly UserBadgesDbContext _badge_context;


        public mPerksController(Transactions_TestDbContext transactions_context, UserBadgesDbContext badge_context)
        {
            _transactions_context = transactions_context;
            _badge_context =  badge_context;
        }

        // response to an api call reagrding cummulative doantion value, mPerks points, current user level and transactions made within a year. 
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

        // returns current user level based on the mPerks points user is at. 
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

        // returns brands count for the badge streak when user is in tier 1. 
        [HttpGet("brandCount1/{userID}")]
        public async Task<IActionResult> GetProductCount1(int userID)
        {
            var user_transactions = _transactions_context.Transactions_Test.Where(x =>  x.CustomerId == userID).ToList();

            var pc = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "PURPLE COW");

            var tg = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "TRUE GOODNESS");
            
            var fbm = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FREDERIKS BY MEIJER");
            
            var fs = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FRESH FROM MEIJER");

            int pc_count = pc ;
            int fd_count = fbm ;
            int fs_count = fs ;
            int tg_count = tg ;

            var badges = _badge_context.UserBadges.Where(c => c.userID == userID  && c.Teir == 1).Select(c => c.Badges).ToList();

            var count = new BadgeCount
            {
                Badges_Earned = badges,
                Pc_count = pc_count,
                Fd_count = fd_count,
                Fs_count = fs_count,
                Tg_count = tg_count,
            };

            return Ok(count);
        }

        // returns brands count for the badge streak when user is in tier 2.
        [HttpGet("brandCount2/{userID}")]
        public async Task<IActionResult> GetProductCount2(int userID)
        {
            var count_tier_1 = _badge_context.UserBadges.Count(c => c.userID == userID && c.Teir == 1);
           
            var user_transactions = _transactions_context.Transactions_Test.Where(x =>  x.CustomerId == userID).ToList();

            var pc = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "PURPLE COW");

            var tg = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "TRUE GOODNESS");
            
            var fbm = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FREDERIKS BY MEIJER");
            
            var fs = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FRESH FROM MEIJER");

            int pc_count = 0;
            int fd_count = 0;
            int fs_count = 0;
            int tg_count = 0; 

            List<string> badges = [];

            if (count_tier_1 == 9)
            {
                badges = _badge_context.UserBadges.Where(c => c.userID == userID  && c.Teir == 2).Select(c => c.Badges).ToList();
                pc_count = pc - 5;
                if (pc_count < 0)
                {
                    pc_count = 0;
                }
                fd_count = fbm - 5;
                if (fd_count < 0)
                {
                    fd_count = 0;
                }
                fs_count = fs - 5;
                if (fs_count < 0)
                {
                    fs_count = 0;
                }
                tg_count = tg - 5;
                if (tg_count < 0)
                {
                    tg_count = 0;
                }
            }
            
            var count = new BadgeCount
            {
                Badges_Earned = badges,
                Pc_count = pc_count,
                Fd_count = fd_count,
                Fs_count = fs_count,
                Tg_count = tg_count,
            };

            return Ok(count);
        }

        // returns brands count for the badge streak when user is in tier 3. 
        [HttpGet("brandCount3/{userID}")]
        public async Task<IActionResult> GetProductCount3(int userID)
        {
            var count_tier_2 = _badge_context.UserBadges.Count(c => c.userID == userID && c.Teir == 2);

            var user_transactions = _transactions_context.Transactions_Test.Where(x =>  x.CustomerId == userID).ToList();

            var pc = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "PURPLE COW");

            var tg = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "TRUE GOODNESS");
            
            var fbm = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FREDERIKS BY MEIJER");
            
            var fs = user_transactions.SelectMany(x => x.Brands_Purchased.Split(','))
                .Select(y => y.Trim()).Count(y => y == "FRESH FROM MEIJER");

            int pc_count = 0;
            int fd_count = 0;
            int fs_count = 0;
            int tg_count = 0; 

            List<string> badges = [];

            if (count_tier_2 == 10)
            {
                badges = _badge_context.UserBadges.Where(c => c.userID == userID  && c.Teir == 3).Select(c => c.Badges).ToList();
                pc_count = pc - 15;
                if (pc_count < 0)
                {
                    pc_count = 0;
                }
                fd_count = fbm - 15;
                if (fd_count < 0)
                {
                    fd_count = 0;
                }
                fs_count = fs - 15;
                if (fs_count < 0)
                {
                    fs_count = 0;
                }
                tg_count = tg - 15;
                if (tg_count < 0)
                {
                    tg_count = 0;
                }
            }

            var count = new BadgeCount
            {
                Badges_Earned = badges,
                Pc_count = pc_count,
                Fd_count = fd_count,
                Fs_count = fs_count,
                Tg_count = tg_count,
            };

            return Ok(count);
        }



    }
}