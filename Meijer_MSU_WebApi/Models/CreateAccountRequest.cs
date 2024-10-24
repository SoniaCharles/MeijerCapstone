using System.ComponentModel.DataAnnotations;

namespace Meijer_MSU_WebApi.Models
{
    public class CreateAccountRequest
    {
        [Required(ErrorMessage = "First Name is required.")]
        public string FirstName { get; set; }

        [Required(ErrorMessage = "Last Name is required.")]
        public string LastName { get; set; }

        [Required(ErrorMessage = "Date of Birth is required.")]
        public DateTime Birthdate { get; set; }

        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Invalid Email Address.")]
        public string Email { get; set; }

        [Required(ErrorMessage = "Phone Number is required.")]
        public long Phone1 { get; set; }

        [Required(ErrorMessage = "Password is required.")]
        [StringLength(100, ErrorMessage = "Password must be at least 6 characters long.", MinimumLength = 6)]
        public string Password { get; set; }

        // New optional address fields
        [StringLength(50, ErrorMessage = "Street Name must not exceed 50 characters.")]
        public string? Street_Name { get; set; } // Optional

        [StringLength(50, ErrorMessage = "City must not exceed 50 characters.")]
        public string? City { get; set; } // Optional

        public int? Zip_Code { get; set; } // Optional

        [StringLength(50, ErrorMessage = "State must not exceed 50 characters.")]
        public string? State { get; set; } // Optional
    }
}
