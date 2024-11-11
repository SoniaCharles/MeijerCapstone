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
            var customer = await _context.Customers
                .FirstOrDefaultAsync(c => c.ResetPasswordToken == resetPasswordRequest.Token 
                                          && c.ResetPasswordTokenExpiration > DateTime.UtcNow);

            if (customer == null)
            {
                return BadRequest("Invalid or expired token.");
            }

            // Update the password
            customer.Password = resetPasswordRequest.NewPassword; // Ensure password hashing here
            customer.ResetPasswordToken = null; // Invalidate the token
            customer.ResetPasswordTokenExpiration = null;
            await _context.SaveChangesAsync();

            return Ok("Password has been reset successfully.");
        }
    }
}
