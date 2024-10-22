using System.ComponentModel.DataAnnotations;

namespace Meijer_MSU_WebApi.Models
{
    public class ForgotPasswordRequest
    {
        [Required]
        [EmailAddress]
        public string? Email { get; set; }
    }
}
