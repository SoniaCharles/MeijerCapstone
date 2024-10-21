using System.ComponentModel.DataAnnotations;

namespace Meijer_MSU_WebApi.Models
{
    public class ResetPasswordRequest
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        [StringLength(100, MinimumLength = 6)]
        public string NewPassword { get; set; } // New password should meet your criteria
    }
}
