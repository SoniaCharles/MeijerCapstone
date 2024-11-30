using Microsoft.AspNetCore.Mvc;
using UserBadges.DB;

// sends http reqeusts to web app
// controller for api requests regrading badges. 
namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("badge/")]
    public class BadgeController : ControllerBase
    {
        private readonly UserBadgesDbContext _context;

        public BadgeController(UserBadgesDbContext context)
        {
            _context = context;
        }

        // response as boolean value to api call asking if the badges tier can change or not. 
        [HttpGet("Count/{userID}/{tier}")]
        public async Task<IActionResult> GetNumberOfBadges(int userID, int tier)
        {
            var change = false;
            var count = _context.UserBadges.Count(c => c.userID == userID && c.Teir == tier);
            if (tier == 1)
            {
                if (count == 9)
                {
                    change = true;
                }
            }
            if (tier == 2 || tier == 3)
            {
                if (count == 10)
                {
                    change = true;
                }

            }
            if (tier == 4)
            {
                if (count == 1)
                {
                    change = true;

                }
            }

            return Ok(change);
        }


    }
}