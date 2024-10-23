using System.ComponentModel.DataAnnotations;

namespace Meijer_MSU_WebApi.Models
{
    public class LoginRequest
    {
        [Required]                                // Ensures that this field is required
        [EmailAddress]                            // Validates that this field is a valid email address
        public string? Email { get; set; }        // Customer's email address

        [Required]                                // Ensures that this field is required
        [StringLength(100, MinimumLength = 1)]   // Sets a minimum and maximum length for the password
        public string? Password { get; set; }      // Customer's password
    }
}

