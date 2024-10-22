using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;
using Customers.DB; // Make sure to use the correct namespace for CustomerDbContext
using Meijer_MSU_WebApi.Models; // Adjust namespace for LoginRequest

namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LoginController : ControllerBase
    {
        private readonly CustomersDbContext _context; // Database context

        public LoginController(CustomersDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> Login([FromBody] LoginRequest loginRequest)
        {
            if (!ModelState.IsValid) // Check if the model state is valid
            {
                return BadRequest(ModelState); // Return a 400 Bad Request if not valid
            }

            // Find the customer by email
            var customer = await _context.Customers
                .FirstOrDefaultAsync(c => c.Email == loginRequest.Email);

            // Check if customer exists and password matches (consider hashing passwords in production)
            if (customer == null || customer.Password != loginRequest.Password)
            {
                return Unauthorized(); // Return a 401 Unauthorized if credentials are invalid
            }

          
            return Ok(customer); // For now, just return the customer details
        }
    }
}
