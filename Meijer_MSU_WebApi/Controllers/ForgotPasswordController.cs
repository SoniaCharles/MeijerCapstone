using Microsoft.AspNetCore.Mvc;
using System.Net;
using System.Net.Mail;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;
using Customers.DB; 
using Meijer_MSU_WebApi.Models;

namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ForgotPasswordController : ControllerBase
    {
        private readonly CustomersDbContext _context; // Use your CustomersDbContext here

        // Constructor to inject the CustomersDbContext
        public ForgotPasswordController(CustomersDbContext context)
        {
            _context = context;
        }

        // POST: api/ForgotPassword
        [HttpPost]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequest forgotPasswordRequest)
        {
            // Validate the incoming request body
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Check if the user exists
            var customer = await _context.Customers
                .FirstOrDefaultAsync(c => c.Email == forgotPasswordRequest.Email);

            if (customer == null)
            {
                return NotFound("User with this email does not exist.");
            }

            // Generate a token (for simplicity, using a GUID)
            var token = System.Guid.NewGuid().ToString();
            // Store token and expiration in the database
            customer.ResetPasswordToken = token;
            customer.ResetPasswordTokenExpiration = DateTime.UtcNow.AddHours(1); // Token expires in 1 hour
            await _context.SaveChangesAsync();

            

            try
            {

                var resetLink = $"http://localhost:3000/ResetPassword?token={token}";
                SendResetEmail(forgotPasswordRequest.Email, resetLink);

                return Ok("Password reset email has been sent.");
            }
            catch (SmtpException ex)
            {
                // Log the SMTP error and return a 500 Internal Server Error
                Console.WriteLine($"SMTP Error: {ex.Message}");
                return StatusCode((int)HttpStatusCode.InternalServerError, "Failed to send email.");
            }
            catch (Exception ex)
            {
                // Catch any general exceptions
                Console.WriteLine($"General Error: {ex.Message}");
                return StatusCode((int)HttpStatusCode.InternalServerError, "An unexpected error occurred.");
            }
        }

        // Method to send the reset email
        private void SendResetEmail(string toEmail, string resetLink)
        {
            var fromEmail = "teammeijercapstone24@gmail.com";
            
            // Use App Password from Google, not your regular Gmail password
            var fromPassword = "opah owme ybms ixtx"; // Replace this with your actual App Password

            var smtpClient = new SmtpClient("smtp.gmail.com")
            {
                Port = 587, // Port for TLS/SSL
                Credentials = new NetworkCredential(fromEmail, fromPassword),
                EnableSsl = true,
            };

            var mailMessage = new MailMessage
            {
                From = new MailAddress(fromEmail),
                Subject = "Password Reset Request",
                Body = $"Please reset your password using the following link: {resetLink}",
                IsBodyHtml = true, // Enable HTML content if needed
            };

            mailMessage.To.Add(toEmail);

            try
            {
                smtpClient.Send(mailMessage);
                Console.WriteLine("Password reset email sent successfully.");
            }
            catch (SmtpException ex)
            {
                Console.WriteLine($"SMTP Error: {ex.Message}");
                throw;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"General Error: {ex.Message}");
                throw;
            }
        }
    }
}
