using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;
using Customers.DB; 
using Meijer_MSU_WebApi.Models;

namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CreateAccountController : ControllerBase
    {
        private readonly CustomersDbContext _context;

        public CreateAccountController(CustomersDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> CreateAccount([FromBody] CreateAccountRequest createAccountRequest)
        {
            // Validate the incoming request
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Check if the email is already in use
            var existingUser = await _context.Customers
                .FirstOrDefaultAsync(c => c.Email == createAccountRequest.Email);

            if (existingUser != null)
            {
                return Conflict("Email is already in use.");
            }

            // Create a new user instance
            var newUser = new Customer
            {
                FirstName = createAccountRequest.FirstName,
                LastName = createAccountRequest.LastName,
                Birthdate = createAccountRequest.Birthdate,
                Email = createAccountRequest.Email,
                Phone1 = createAccountRequest.Phone1,
                Password = createAccountRequest.Password, // Store the plain text password for now (avoid in production)

                // Map the new address fields
                Street_Name = createAccountRequest.Street_Name,
                City = createAccountRequest.City,
                Zip_Code = createAccountRequest.Zip_Code,
                State = createAccountRequest.State
            };

            // Add the new user to the database
            await _context.Customers.AddAsync(newUser);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(CreateAccount), new { id = newUser.CustomerID }, newUser);
        }
    }
}
