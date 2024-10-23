using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;
using Customers.DB;
using Meijer_MSU_WebApi.Models;

namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ResetPasswordController : ControllerBase
    {
        private readonly CustomersDbContext _context;

        public ResetPasswordController(CustomersDbContext context)
        {
            _context = context;
        }

        // POST: api/ResetPassword
        [HttpPost]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordRequest resetPasswordRequest)
        {
            // Validate the incoming request body
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Check if the user exists by email
            var customer = await _context.Customers
                .FirstOrDefaultAsync(c => c.Email == resetPasswordRequest.Email);

            if (customer == null)
            {
                return NotFound("User with this email does not exist.");
            }

            // Update the password
            customer.Password = resetPasswordRequest.NewPassword; // Ensure to hash the password before saving

            _context.Customers.Update(customer);
            await _context.SaveChangesAsync();

            return Ok("Password has been successfully reset.");
        }
    }
}
